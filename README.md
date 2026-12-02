# ogbor_youth_techfest

## Attendee registration

The attendee form lives at `/register/attend`. Submissions are validated in the
browser and again on the server, then stored in PostgreSQL through the
`/api/attendee` route handler.

Every successful registration generates a unique code (`OYTF-2026-0091`) that
is stored in the database and shown in a popup with a copy button. When Resend
is configured, the same code is emailed to the attendee. Use it at the event
entrance to look the attendee up from the admin dashboard. Digital skills,
learning styles, device access, event hopes, and heard-about sources are stored
as arrays.

## Volunteer application

The six-step volunteer form lives at `/register/volunteer`. It asks for contact
details, T-shirt size, previous volunteering, preferred team, skills and skill
level. The browser validates each step and the `/api/volunteer` route handler
validates the full submission again before storing it in PostgreSQL. Every
application receives a volunteer code (`OYTFV-2026-0001`), shown on the final
step and in the volunteer sheet. The final step also links to the volunteer
WhatsApp group.

## Student directory

The public `/students` page lists registered students from participating schools,
linked from the home page. Each student has a registration code
(`OYTFS-2026-0001`) that can be copied from the directory and looked up by an
organiser in `/admin`.

## Manual attendee registration

`/volunteer-admin` is now a password-protected manual registration portal. After
signing in with `VOLUNTEER_ADMIN_PASSWORD`, an organiser can add an attendee
with whatever details are available at the door. Every manual field is optional:
name, phone, age range, location, how they describe themselves, and notes can all
be left blank. Email is not collected here; the row is stored with a blank email
and no email is sent. Unasked questions are saved as empty strings or neutral
placeholders, and a verification code is generated immediately. The portal uses
its own session cookie, so the attendee dashboard password cannot unlock it.

## Admin dashboard

`/admin` is protected by `ADMIN_PASSWORD`. It opens with the summary, a general
code finder, and three sheet boxes only; no registration table is shown until
Attendee, Volunteer or Student is clicked. Each sheet then has its own search,
sort, edit popup and CSV export, and every row shows its verification code.

Clicking any row in the attendee, volunteer or student sheet opens an editor
with that record's saved details. The organiser can change the allowed fields
and save them back to the database, or permanently delete the record after
confirming the inline warning. Verification codes and database IDs are never
editable. The same actions are available from the code finder's result popup
through **EDIT / DELETE**.

**FIND A REGISTRATION** is general: it recognises attendee (`OYTF-2026-####`),
volunteer (`OYTFV-2026-####`) and student (`OYTFS-2026-####`) codes, no matter
which sheet is open, and opens the matching person's details.

The headline total counts unique people by name across the attendee and
volunteer sheets. If the same name appears in both, it is counted once; the
volunteer box shows how many of those overlaps exist. Blank manual names are
counted individually rather than merged, and student records do not affect that
total.

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and set your values:

   ```bash
   cp .env.example .env.local
   ```

   ```env
   DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE_NAME
   DATABASE_SSL=false
   ADMIN_PASSWORD=a-long-random-password
   VOLUNTEER_ADMIN_PASSWORD=a-different-long-random-password
   RESEND_API_KEY=re_your_api_key_here
   EMAIL_FROM=Ogbor Youth Tech Fest <events@example.com>
   ```

   `RESEND_API_KEY` and `EMAIL_FROM` are optional. If either is missing,
   registration still succeeds and the code is shown in the popup, but no email
   is sent.

   For hosted Postgres that requires TLS, use `?sslmode=verify-full` in
   `DATABASE_URL`. The older `sslmode=require` value behaves the same way with
   the current `pg` driver but prints a deprecation warning.

3. Create the table (run this against the same database as `DATABASE_URL`):

   ```bash
   psql "$DATABASE_URL" -f db/attendee_registrations.sql
   psql "$DATABASE_URL" -f db/volunteer_registrations.sql
   psql "$DATABASE_URL" -f db/student_registrations.sql
   ```

4. If the volunteer table already exists without codes, add them before using
   the current app:

   ```bash
   psql "$DATABASE_URL" -f db/volunteer_registrations_codes.sql
   ```

   For an existing attendee table with the old full email unique index, apply
   the manual-entry email change:

   ```bash
   psql "$DATABASE_URL" -f db/attendee_registrations_optional_email.sql
   ```

5. Optional: if you have a local `public/attendance.csv` export (CSV files in
   `public/` are gitignored), import the registrations. The CSV registration IDs
   become verification codes, and timestamps are interpreted as Africa/Lagos
   local time. The import is idempotent and creates a backup table before
   inserting rows.

   ```bash
   url=$(sed -n 's/^DATABASE_URL=//p' .env | head -n 1)
   psql "$url" -v ON_ERROR_STOP=1 -f db/migrate_attendance_import.sql
   psql "$url" -v ON_ERROR_STOP=1 -f db/import_attendance.sql
   ```

6. Optional: with a local `public/volunteer.csv` export in place, import the
   volunteer applications. The import adds missing codes, skips emails already
   in the table, and maps free-text skills into `other_skill`.

   ```bash
   npm run import:volunteers
   ```

7. Optional: with a local `public/schools.csv` export in place, import the
   student directory. Each row gets a code, and duplicate school/number pairs
   are skipped.

   ```bash
   npm run import:students
   ```

8. Start the app:

   ```bash
   npm run dev
   ```

Open `/register/attend` to submit a test registration and confirm the row
appears in the attendee sheet at `/admin`. Open `/register/volunteer` to submit a
test application and confirm it appears in the volunteer sheet at `/admin`.
Sign in at `/volunteer-admin` with `VOLUNTEER_ADMIN_PASSWORD` to manually add an
attendee and confirm the new row appears in the attendee sheet.

Both the registration form and admin dashboard use the project's self-hosted
Next.js fonts (Nunito for body copy and Space Grotesk for headings).
