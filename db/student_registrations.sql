-- Ogbor Youth Tech Fest 2026 — student directory
-- Run with: psql "$DATABASE_URL" -f db/student_registrations.sql

CREATE TABLE IF NOT EXISTS student_registrations (
  id BIGSERIAL PRIMARY KEY,
  verification_code TEXT NOT NULL,
  student_number TEXT NOT NULL,
  school TEXT NOT NULL,
  student_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS student_registrations_code_unique
  ON student_registrations (verification_code);

CREATE UNIQUE INDEX IF NOT EXISTS student_registrations_number_unique
  ON student_registrations (school, student_number);

CREATE INDEX IF NOT EXISTS student_registrations_school_idx
  ON student_registrations (school);

CREATE INDEX IF NOT EXISTS student_registrations_created_at_idx
  ON student_registrations (created_at DESC);
