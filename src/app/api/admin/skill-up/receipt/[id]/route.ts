import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  isAdminAuthenticated,
  isAdminConfigured,
} from "@/lib/admin-auth";
import { getPool } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin access is not configured yet." },
      { status: 503 },
    );
  }

  if (!isAdminAuthenticated(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    return NextResponse.json({ error: "Invalid receipt." }, { status: 400 });
  }

  try {
    const result = await getPool().query<{
      receipt_file_name: string;
      receipt_mime_type: string;
      receipt_data: Buffer | null;
    }>(
      `SELECT receipt_file_name, receipt_mime_type, receipt_data
       FROM skill_up_registrations
       WHERE id = $1`,
      [id],
    );

    const row = result.rows[0];
    if (!row || !row.receipt_data) {
      return NextResponse.json(
        { error: "No receipt was uploaded for this registration." },
        { status: 404 },
      );
    }

    const fileName = row.receipt_file_name || `skill-up-receipt-${id}`;

    return new Response(new Uint8Array(row.receipt_data), {
      headers: {
        "Content-Type": row.receipt_mime_type || "application/octet-stream",
        "Content-Disposition": `inline; filename="${fileName.replace(/"/g, "")}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("Failed to load Skill-Up receipt:", error);
    return NextResponse.json(
      { error: "We could not load that receipt." },
      { status: 500 },
    );
  }
}
