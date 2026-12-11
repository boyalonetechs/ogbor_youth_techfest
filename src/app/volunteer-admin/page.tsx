import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";
import ManualRegistrationDashboard from "@/components/ManualRegistrationDashboard";
import { isDatabaseConfigured } from "@/lib/db";
import {
  isVolunteerAdminAuthenticated,
  isVolunteerAdminConfigured,
  VOLUNTEER_ADMIN_COOKIE,
} from "@/lib/volunteer-admin-auth";

export const metadata: Metadata = {
  title: "Manual Registration | Ogbor Youth Tech Fest",
  description: "Password-protected manual attendee registration portal.",
  robots: { index: false, follow: false },
};

async function ManualRegistrationContent() {
  await connection();

  const configured = isVolunteerAdminConfigured() && isDatabaseConfigured();
  const cookieStore = await cookies();
  const authenticated = configured
    ? isVolunteerAdminAuthenticated(
        cookieStore.get(VOLUNTEER_ADMIN_COOKIE)?.value,
      )
    : false;

  return (
    <ManualRegistrationDashboard
      key={authenticated ? "manual-registration-in" : "manual-registration-out"}
      configured={configured}
      authenticated={authenticated}
    />
  );
}

export default function VolunteerAdminPage() {
  return (
    <main className="min-h-screen bg-brand-sun font-hero text-brand-ink">
      <header className="flex items-center justify-between gap-5 border-b border-brand-ink/15 px-[4%] py-3.5 xl:px-[max(4%,calc((100%-1400px)/2))]">
        <strong className="font-hero text-[18px] uppercase tracking-[-0.06em]">
          OGBOR <span className="text-brand-forest">YOUTH TECH FEST</span>
        </strong>
        <nav className="flex items-center gap-[18px] text-[11px] font-extrabold uppercase text-brand-ink/60">
          <Link className="transition-colors hover:text-brand-forest" href="/">Home</Link>
          <Link className="transition-colors hover:text-brand-forest" href="/admin">Registration dashboard</Link>
        </nav>
      </header>
      <Suspense
        fallback={
          <div className="oytf-admin-state">Loading registration form…</div>
        }
      >
        <ManualRegistrationContent />
      </Suspense>
    </main>
  );
}
