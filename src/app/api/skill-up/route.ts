import { getPool, isDatabaseConfigured } from "@/lib/db";
import { validateSkillUpForm } from "@/lib/skill-up";

function isEmailUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: string }).code === "23505" &&
    (error as { constraint?: string }).constraint ===
      "skill_up_registrations_email_unique"
  );
}

function duplicateEmailResponse() {
  return Response.json(
    {
      ok: false,
      error: "This email address is already registered for Skill-Up.",
      errors: {
        email:
          "This email is already registered for Skill-Up. Contact us if you need to change your details.",
      },
    },
    { status: 409 },
  );
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const result = validateSkillUpForm(payload);
  if (!result.ok) {
    return Response.json(
      { error: "Some answers need your attention.", errors: result.errors },
      { status: 400 },
    );
  }

  if (!isDatabaseConfigured()) {
    return Response.json(
      { error: "Registration is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const {
    fullName,
    whatsapp,
    email,
    residence,
    otherResidence,
    track,
    additionalInfo,
  } = result.data;

  try {
    const existing = await getPool().query(
      `SELECT 1 FROM skill_up_registrations WHERE lower(email) = lower($1) LIMIT 1`,
      [email],
    );
    if (existing.rowCount) return duplicateEmailResponse();
  } catch (error) {
    console.error("Failed to check for duplicate Skill-Up email:", error);
    return Response.json(
      { error: "We could not check your registration. Please try again." },
      { status: 500 },
    );
  }

  try {
    const inserted = await getPool().query<{ id: string; track: string }>(
      `INSERT INTO skill_up_registrations
        (full_name, whatsapp, email, residence, other_residence, track, additional_info)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, track`,
      [
        fullName,
        whatsapp,
        email,
        residence,
        residence === "Other" ? otherResidence : "",
        track,
        additionalInfo,
      ],
    );

    return Response.json(
      {
        ok: true,
        id: inserted.rows[0]?.id ?? null,
        track: inserted.rows[0]?.track ?? track,
      },
      { status: 201 },
    );
  } catch (error) {
    // A race between two simultaneous registrations still reaches the unique
    // index even after the pre-check above.
    if (isEmailUniqueViolation(error)) return duplicateEmailResponse();

    console.error("Failed to save Skill-Up registration:", error);
    return Response.json(
      { error: "We could not save your registration. Please try again." },
      { status: 500 },
    );
  }
}
