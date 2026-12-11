import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";
import AdminDashboard from "@/components/AdminDashboard";
import {
  ADMIN_COOKIE,
  isAdminAuthenticated,
  isAdminConfigured,
} from "@/lib/admin-auth";
import { isDatabaseConfigured } from "@/lib/db";
import { getAttendeeRegistrations } from "@/lib/registrations";
import { getVolunteerRegistrations } from "@/lib/volunteer-registrations";

export const metadata: Metadata = {
  title: "Admin | Ogbor Youth Tech Fest",
  description:
    "Event admin dashboard for attendee registrations and verification.",
  robots: { index: false, follow: false },
};

async function AdminContent() {
  await connection();

  const configured = isAdminConfigured() && isDatabaseConfigured();
  const cookieStore = await cookies();
  const authenticated = configured
    ? isAdminAuthenticated(cookieStore.get(ADMIN_COOKIE)?.value)
    : false;

  const registrations =
    configured && authenticated ? await getAttendeeRegistrations() : [];
  const volunteers =
    configured && authenticated ? await getVolunteerRegistrations() : [];

  const today = new Date().toISOString().slice(0, 10);

  return (
    <AdminDashboard
      key={authenticated ? "admin-in" : "admin-out"}
      initialRegistrations={registrations}
      initialVolunteers={volunteers}
      configured={configured}
      authenticated={authenticated}
      today={today}
    />
  );
}

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-brand-sun font-hero text-brand-ink">
      <header className="flex items-center justify-between gap-5 border-b border-brand-ink/15 px-[4%] py-3.5 xl:px-[max(4%,calc((100%-1400px)/2))]">
        <strong className="font-hero text-[18px] uppercase tracking-[-0.06em]">
          OGBOR <span className="text-brand-forest">YOUTH TECH FEST</span>
        </strong>
        <nav className="flex items-center gap-[18px] text-[11px] font-extrabold uppercase text-brand-ink/60">
          <Link className="transition-colors hover:text-brand-forest" href="/">Home</Link>
          <Link className="transition-colors hover:text-brand-forest" href="/skill-up/register">Registration</Link>
          <Link className="transition-colors hover:text-brand-forest" href="/volunteer-admin">Manual entry</Link>
        </nav>
      </header>
      <Suspense
        fallback={
          <div className="oytf-admin-state">Loading registrations…</div>
        }
      >
        <AdminContent />
      </Suspense>
    </main>
  );
}
