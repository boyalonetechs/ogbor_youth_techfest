/**
 * Import the school student list into student_registrations.
 *
 * Run with: npm run import:students
 */

import "dotenv/config";
import { readFileSync } from "node:fs";
import path from "node:path";
import { Pool } from "pg";

const CSV_PATH = path.join(process.cwd(), "public", "schools.csv");
const CODE_PREFIX = "OYTFS-2027-";

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];

    if (inQuotes) {
      if (char === '"') {
        if (text[index + 1] === '"') {
          field += '"';
          index += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

function makeCodeGenerator(usedCodes: Set<string>): () => string {
  return () => {
    for (let attempt = 0; attempt < 10_000; attempt += 1) {
      const code = `${CODE_PREFIX}${String(
        Math.floor(Math.random() * 10_000),
      ).padStart(4, "0")}`;
      if (!usedCodes.has(code)) {
        usedCodes.add(code);
        return code;
      }
    }
    throw new Error("Could not generate a unique student code.");
  };
}

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const csvText = readFileSync(CSV_PATH, "utf8").replace(/^\uFEFF/, "");
  const [header, ...dataRows] = parseCsv(csvText);
  if (!header) throw new Error("The student CSV has no header row.");

  const column = (name: string) =>
    header.findIndex((value) => clean(value) === name);
  const field = (row: string[], name: string) => {
    const index = column(name);
    return index < 0 ? "" : clean(row[index]);
  };

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl:
      process.env.DATABASE_SSL === "true"
        ? { rejectUnauthorized: false }
        : undefined,
  });
  const client = await pool.connect();

  let inserted = 0;
  let backfilled = 0;
  let skippedDuplicates = 0;
  let skippedInvalid = 0;

  try {
    await client.query("BEGIN");

    const usedCodes = new Set(
      (
        await client.query<{ verification_code: string }>(
          `SELECT verification_code FROM student_registrations`,
        )
      ).rows.map((row) => row.verification_code).filter(Boolean),
    );
    const nextCode = makeCodeGenerator(usedCodes);

    const missingCodes = await client.query<{ id: string }>(
      `SELECT id FROM student_registrations
       WHERE verification_code IS NULL OR verification_code = ''
       ORDER BY id`,
    );
    for (const row of missingCodes.rows) {
      await client.query(
        `UPDATE student_registrations SET verification_code = $1 WHERE id = $2`,
        [nextCode(), row.id],
      );
      backfilled += 1;
    }

    for (const row of dataRows) {
      const studentNumber = field(row, "No.");
      const school = field(row, "School");
      const studentName = field(row, "Student Name");

      if (!studentNumber || !school || !studentName) {
        skippedInvalid += 1;
        continue;
      }

      const duplicate = await client.query(
        `SELECT 1 FROM student_registrations
         WHERE school = $1 AND student_number = $2 LIMIT 1`,
        [school, studentNumber],
      );
      if (duplicate.rowCount) {
        skippedDuplicates += 1;
        continue;
      }

      await client.query(
        `INSERT INTO student_registrations (
           verification_code, student_number, school, student_name
         ) VALUES ($1, $2, $3, $4)`,
        [nextCode(), studentNumber, school, studentName],
      );
      inserted += 1;
    }

    await client.query("COMMIT");
    console.log(
      JSON.stringify(
        {
          rowsInCsv: dataRows.length,
          inserted,
          backfilled,
          skippedDuplicates,
          skippedInvalid,
        },
        null,
        2,
      ),
    );
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
