-- Allow manual registrations to omit an email address while keeping every
-- supplied email unique across attendee registrations.
-- Run with: psql "$DATABASE_URL" -f db/attendee_registrations_optional_email.sql

DROP INDEX IF EXISTS attendee_registrations_email_unique;

CREATE UNIQUE INDEX attendee_registrations_email_unique
  ON attendee_registrations (lower(email))
  WHERE email IS NOT NULL AND btrim(email) <> '';
