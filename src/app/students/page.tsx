import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import StudentDirectory from "@/components/StudentDirectory";
import { isDatabaseConfigured } from "@/lib/db";
import { getStudentRegistrations } from "@/lib/student-registrations";
import "@/components/landing/landing.css";

export const metadata: Metadata = {
  title: "Student Directory | Ogbor Youth Tech Fest 2026",
  description:
    "Student registration directory for Ogbor Youth Tech Fest 2026 participating schools.",
};

async function StudentContent() {
  await connection();

  const students = isDatabaseConfigured() ? await getStudentRegistrations() : [];

  return <StudentDirectory students={students} />;
}

export default function StudentsPage() {
  return (
    <main className="oytf min-h-screen bg-brand-sun! text-brand-ink!">
      <Navbar />
      <section className="mx-auto w-full max-w-[1180px] px-5 pb-24 pt-16 sm:px-8 sm:pt-20">
        <span className="oytf-kicker">
          <span>OGBOR YOUTH TECH FEST 2026</span>
          <span>STUDENT DIRECTORY</span>
        </span>
        <h1 className="oytf-display mt-8">STUDENT DIRECTORY</h1>
        <p className="mt-5 max-w-2xl font-rounded text-sm leading-relaxed text-brand-muted sm:text-base">
          Registered students from our participating schools. Find a name or
          registration code below, then copy the code for check-in at the event.
        </p>

        <div className="mt-10">
          <Suspense fallback={<p className="font-rounded text-sm">Loading students…</p>}>
            <StudentContent />
          </Suspense>
        </div>

        <div className="mt-14 border-t-2 border-brand-ink pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border-2 border-brand-ink bg-brand-ink px-5 py-3 font-rounded text-xs font-black uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-forest"
          >
            BACK TO HOME <span aria-hidden="true">←</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
