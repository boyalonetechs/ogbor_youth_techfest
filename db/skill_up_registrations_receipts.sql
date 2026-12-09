-- Restore receipt upload columns for SKILL-UP pay-now registrations.
-- Run with: psql "$DATABASE_URL" -f db/skill_up_registrations_receipts.sql

ALTER TABLE skill_up_registrations
  ADD COLUMN IF NOT EXISTS receipt_file_name TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS receipt_mime_type TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS receipt_data BYTEA,
  ADD COLUMN IF NOT EXISTS receipt_uploaded_at TIMESTAMPTZ;
