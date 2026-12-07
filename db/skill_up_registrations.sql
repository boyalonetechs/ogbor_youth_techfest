-- Ogbor Youth Tech Fest 2026 — SKILL-UP learner registrations
-- Run with: psql "$DATABASE_URL" -f db/skill_up_registrations.sql

CREATE TABLE IF NOT EXISTS skill_up_registrations (
  id BIGSERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  residence TEXT NOT NULL,
  other_residence TEXT NOT NULL DEFAULT '',
  track TEXT NOT NULL,
  additional_info TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- One Skill-Up registration per email address, case-insensitive.
CREATE UNIQUE INDEX IF NOT EXISTS skill_up_registrations_email_unique
  ON skill_up_registrations (lower(email));

CREATE INDEX IF NOT EXISTS skill_up_registrations_track_idx
  ON skill_up_registrations (track);

CREATE INDEX IF NOT EXISTS skill_up_registrations_created_at_idx
  ON skill_up_registrations (created_at DESC);
