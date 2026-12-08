-- Add the pay-now / register-only choice to SKILL-UP registrations.
-- Run with: psql "$DATABASE_URL" -f db/skill_up_registrations_payment_choice.sql

ALTER TABLE skill_up_registrations
  ADD COLUMN IF NOT EXISTS payment_choice TEXT NOT NULL DEFAULT 'register';

-- Remove the receipt-upload columns from the earlier draft (proof of payment
-- is now submitted in the WhatsApp group instead).
ALTER TABLE skill_up_registrations
  DROP COLUMN IF EXISTS receipt_file_name,
  DROP COLUMN IF EXISTS receipt_mime_type,
  DROP COLUMN IF EXISTS receipt_data,
  DROP COLUMN IF EXISTS receipt_uploaded_at;
