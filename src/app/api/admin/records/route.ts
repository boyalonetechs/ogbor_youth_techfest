import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import {
  ADMIN_RECORD_FIELDS,
  isAdminRecordKind,
  type AdminRecordKind,
} from "@/lib/admin-records";
import { getPool } from "@/lib/db";

const TABLES: Record<AdminRecordKind, string> = {
  attendee: "attendee_registrations",
  volunteer: "volunteer_registrations",
  student: "student_registrations",
};

type RecordBody = {
  kind?: unknown;
  id?: unknown;
  updates?: unknown;
};

function guard(request: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin access is not configured yet." },
      { status: 503 },
    );
  }
  if (!isAdminAuthenticated(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  return null;
}

function normalizeId(value: unknown): string | null {
  if (typeof value === "number" && Number.isSafeInteger(value)) {
    return String(value);
  }
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    return value.trim();
  }
  return null;
}

function normalizeUpdates(
  kind: AdminRecordKind,
  input: unknown,
): Record<string, string | string[]> | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;

  const source = input as Record<string, unknown>;
  const updates: Record<string, string | string[]> = {};

  for (const field of ADMIN_RECORD_FIELDS[kind]) {
    if (!Object.prototype.hasOwnProperty.call(source, field.key)) continue;

    const value = source[field.key];
    if (typeof value !== "string") return null;

    if (field.type === "list") {
      updates[field.key] = value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
      continue;
    }

    updates[field.key] =
      field.key === "email" ? value.trim().toLowerCase() : value.trim();
  }

  return Object.keys(updates).length > 0 ? updates : null;
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: string }).code === "23505"
  );
}

export async function PATCH(request: NextRequest) {
  const denied = guard(request);
  if (denied) return denied;

  const body = (await request.json().catch(() => null)) as RecordBody | null;
  const kind = body?.kind;
  const id = normalizeId(body?.id);

  if (!isAdminRecordKind(kind) || !id) {
    return NextResponse.json(
      { error: "Choose a valid record to update." },
      { status: 400 },
    );
  }

  const updates = normalizeUpdates(kind, body?.updates);
  if (!updates) {
    return NextResponse.json(
      { error: "Choose at least one field to update." },
      { status: 400 },
    );
  }

  const columns = Object.keys(updates);
  const values = columns.map((column) => updates[column]);
  const assignments = columns
    .map((column, index) => `${column} = $${index + 1}`)
    .join(", ");
  const idPlaceholder = `$${columns.length + 1}`;

  try {
    const result = await getPool().query(
      `UPDATE ${TABLES[kind]}
       SET ${assignments}
       WHERE id = ${idPlaceholder}
       RETURNING *`,
      [...values, id],
    );

    if (!result.rowCount) {
      return NextResponse.json(
        { error: "That record no longer exists." },
        { status: 404 },
      );
    }

    return NextResponse.json({ ok: true, record: result.rows[0] });
  } catch (error) {
    if (isUniqueViolation(error)) {
      return NextResponse.json(
        { error: "That value is already used by another record." },
        { status: 409 },
      );
    }

    console.error("Failed to update admin record:", error);
    return NextResponse.json(
      { error: "We could not save those changes." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  const denied = guard(request);
  if (denied) return denied;

  const body = (await request.json().catch(() => null)) as RecordBody | null;
  const kind = body?.kind;
  const id = normalizeId(body?.id);

  if (!isAdminRecordKind(kind) || !id) {
    return NextResponse.json(
      { error: "Choose a valid record to delete." },
      { status: 400 },
    );
  }

  try {
    const result = await getPool().query<{ id: string; verification_code: string }>(
      `DELETE FROM ${TABLES[kind]}
       WHERE id = $1
       RETURNING id, verification_code`,
      [id],
    );

    if (!result.rowCount) {
      return NextResponse.json(
        { error: "That record no longer exists." },
        { status: 404 },
      );
    }

    return NextResponse.json({ ok: true, deleted: result.rows[0] });
  } catch (error) {
    console.error("Failed to delete admin record:", error);
    return NextResponse.json(
      { error: "We could not delete that record." },
      { status: 500 },
    );
  }
}
