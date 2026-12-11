import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/landing/Footer";
import SkillUpPaymentPanel from "@/components/SkillUpPaymentPanel";

export const metadata: Metadata = {
  title: "Skill-Up Payment | Ogbor Youth Tech Fest",
  description:
    "Complete your SKILL-UP Ogbor Hill payment and upload your receipt.",
};

export default function SkillUpPaymentPage() {
  return (
    <main className="min-h-screen bg-brand-sun text-brand-ink font-hero">
      <Navbar />

      <section className="px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:pb-28">
        <div className="mx-auto w-full max-w-[1120px]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-4">
            <div className="flex items-center justify-between gap-5 text-[9px] font-extrabold uppercase tracking-[0.13em] text-brand-ink/65">
              <span>SKILL-UP OGBOR HILL</span>
              <span>PAYMENT DETAILS</span>
            </div>
            <Link
              href="/skill-up"
              className="font-rounded text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand-forest underline decoration-brand-forest/30 underline-offset-4"
            >
              Back to Skill-Up
            </Link>
          </div>

          <SkillUpPaymentPanel />
        </div>
      </section>

      <Footer />
    </main>
  );
}
