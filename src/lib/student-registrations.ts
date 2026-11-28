import { getPool } from "@/lib/db";

export type StudentRegistration = {
  id: string | number;
  verification_code: string;
  student_number: string;
  school: string;
  student_name: string;
  created_at: string;
};

function toIsoString(value: unknown): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

/** Load student directory rows with timestamps normalized to ISO strings. */
export async function getStudentRegistrations(): Promise<StudentRegistration[]> {
  const result = await getPool().query<StudentRegistration>(
    `SELECT * FROM student_registrations ORDER BY school, lpad(student_number, 6, '0')`,
  );

  return result.rows.map((row) => ({
    ...row,
    created_at: toIsoString(row.created_at),
  }));
}
