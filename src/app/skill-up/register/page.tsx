import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/landing/Footer";
import SkillUpForm from "@/components/SkillUpForm";
import "@/components/landing/landing.css";

export const metadata: Metadata = {
  title: "Skill-Up Registration | Ogbor Youth Tech Fest 2026",
  description:
    "Register for SKILL-UP Ogbor Hill, an eight-Saturday practical digital skills programme for young people in Aba.",
};

export default function SkillUpRegistrationPage() {
  return (
    <main className="oytf min-h-screen bg-brand-sun! text-brand-ink!">
      <Navbar />

      <section className="px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:pb-28">
        <div className="mx-auto w-full max-w-[1120px]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-4">
            <div className="oytf-kicker !border-0 !pb-0">
              <span>SKILL-UP OGBOR HILL</span>
              <span>LEARNER REGISTRATION</span>
            </div>
            <Link
              href="/skill-up"
              className="font-rounded text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand-forest underline decoration-brand-forest/30 underline-offset-4"
            >
              Back to Skill-Up
            </Link>
          </div>

          <SkillUpForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
