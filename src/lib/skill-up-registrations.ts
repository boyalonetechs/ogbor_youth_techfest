import { getPool } from "@/lib/db";

export type SkillUpRegistration = {
  id: string | number;
  full_name: string;
  whatsapp: string;
  email: string;
  residence: string;
  other_residence: string;
  track: string;
  additional_info: string;
  payment_choice: string;
  receipt_file_name: string;
  receipt_mime_type: string;
  has_receipt: boolean;
  created_at: string;
};

function toIsoString(value: unknown): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

/**
 * Load Skill-Up registrations with timestamps normalized to ISO strings so
 * server-rendered pages and JSON responses hand the client the same shape.
 * Receipt bytes stay in the database and are served separately by the admin
 * receipt route.
 */
export async function getSkillUpRegistrations(): Promise<
  SkillUpRegistration[]
> {
  const result = await getPool().query<SkillUpRegistration>(
    `SELECT id, full_name, whatsapp, email, residence, other_residence,
            track, additional_info, payment_choice, receipt_file_name,
            receipt_mime_type, (receipt_data IS NOT NULL) AS has_receipt,
            created_at
     FROM skill_up_registrations
     ORDER BY created_at DESC`,
  );

  return result.rows.map((row) => ({
    ...row,
    created_at: toIsoString(row.created_at),
  }));
}
