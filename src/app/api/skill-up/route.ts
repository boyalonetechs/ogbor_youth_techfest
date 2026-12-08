import { getPool, isDatabaseConfigured } from "@/lib/db";
import { validateSkillUpForm } from "@/lib/skill-up";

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
    paymentChoice,
  } = result.data;

  try {
    const inserted = await getPool().query<{ id: string; track: string }>(
      `INSERT INTO skill_up_registrations
        (full_name, whatsapp, email, residence, other_residence, track,
         additional_info, payment_choice)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, track`,
      [
        fullName,
        whatsapp,
        email,
        residence,
        residence === "Other" ? otherResidence : "",
        track,
        additionalInfo,
        paymentChoice,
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
    console.error("Failed to save Skill-Up registration:", error);
    return Response.json(
      { error: "We could not save your registration. Please try again." },
      { status: 500 },
    );
  }
}
