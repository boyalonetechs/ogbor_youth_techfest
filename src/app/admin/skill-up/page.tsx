import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";
import SkillUpAdminSheet from "@/components/SkillUpAdminSheet";
import {
  ADMIN_COOKIE,
  isAdminAuthenticated,
  isAdminConfigured,
} from "@/lib/admin-auth";
import { isDatabaseConfigured } from "@/lib/db";
import { getSkillUpRegistrations } from "@/lib/skill-up-registrations";
import "@/components/landing/landing.css";

export const metadata: Metadata = {
  title: "Skill-Up Registrations | Ogbor Youth Tech Fest",
  description: "View SKILL-UP Ogbor Hill learner registrations.",
  robots: { index: false, follow: false },
};

async function SkillUpAdminContent() {
  await connection();

  const configured = isAdminConfigured() && isDatabaseConfigured();
  const cookieStore = await cookies();
  const authenticated = configured
    ? isAdminAuthenticated(cookieStore.get(ADMIN_COOKIE)?.value)
    : false;

  if (!configured || !authenticated) {
    return (
      <div className="oytf-admin-state">
        <div className="oytf-admin-login">
          <span>ADMIN ACCESS</span>
          <h2>Sign in required</h2>
          <p>
            Sign in to the admin dashboard before viewing Skill-Up
            registrations.
          </p>
          <Link href="/admin" className="oytf-button">
            GO TO ADMIN SIGN IN <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    );
  }

  const registrations = await getSkillUpRegistrations();
  return (
    <div className="oytf-admin-main">
      <SkillUpAdminSheet registrations={registrations} />
    </div>
  );
}

export default function SkillUpAdminPage() {
  return (
    <main className="oytf oytf-admin-page">
      <header className="oytf-admin-topbar">
        <strong>
          OGBOR <span>YOUTH TECH FEST</span> 2027
        </strong>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/skill-up">Skill-Up</Link>
        </nav>
      </header>
      <Suspense
        fallback={
          <div className="oytf-admin-state">
            Loading Skill-Up registrations…
          </div>
        }
      >
        <SkillUpAdminContent />
      </Suspense>
    </main>
  );
}
