-- Ogbor Youth Tech Fest — SKILL-UP learner registrations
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
  payment_choice TEXT NOT NULL DEFAULT 'register',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Allow repeat Skill-Up registrations with the same email address.
DROP INDEX IF EXISTS skill_up_registrations_email_unique;

CREATE INDEX IF NOT EXISTS skill_up_registrations_email_idx
  ON skill_up_registrations (lower(email));

CREATE INDEX IF NOT EXISTS skill_up_registrations_track_idx
  ON skill_up_registrations (track);

CREATE INDEX IF NOT EXISTS skill_up_registrations_created_at_idx
  ON skill_up_registrations (created_at DESC);
