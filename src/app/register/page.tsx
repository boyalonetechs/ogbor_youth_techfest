import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import "@/components/landing/landing.css";

export const metadata: Metadata = {
  title: "Register | Ogbor Youth Tech Fest",
  description:
    "Register to attend, volunteer, or exhibit at Ogbor Youth Tech Fest in Aba, Abia State.",
};

const REGISTRATION_LINKS = {
  skillup: "/skill-up/register",
  volunteer: "/register/volunteer",
  exhibit: "https://forms.gle/F4cdQV1ChMa9Czj68",
} as const;

const options = [
  {
    key: "skillup",
    index: "01 / SKILL-UP",
    title: "Register for Skill-Up",
    description:
      "Join SKILL-UP Ogbor Hill, an eight-Saturday practical training programme designed to help young people build marketable digital skills.",
    href: REGISTRATION_LINKS.skillup,
    cta: "Register for Skill-Up",
    tone: "oytf-involve-card--attend",
  },
  {
    key: "volunteer",
    index: "02 / VOLUNTEER",
    title: "Become a volunteer",
    description:
      "Contribute your time, skills and creativity towards delivering an impactful experience for 1,000 young people.",
    href: REGISTRATION_LINKS.volunteer,
    cta: "Apply to volunteer",
    tone: "oytf-involve-card--volunteer",
  },
  {
    key: "exhibit",
    index: "03 / EXHIBIT",
    title: "Exhibit at the tech fest",
    description:
      "Showcase your products, services, innovations and business ideas to an audience of young people, entrepreneurs and professionals.",
    href: REGISTRATION_LINKS.exhibit,
    cta: "Apply to exhibit",
    tone: "oytf-involve-card--exhibit",
  },
] as const;

export default function RegisterPage() {
  return (
    <main className="oytf">
      <Navbar />
      <section className="oytf-section oytf-involved" id="register">
        <div className="oytf-kicker">
          <span>REGISTER</span>
          <span>Ogbor Youth Tech Fest</span>
        </div>

        <div className="oytf-involved-heading">
          <h1 className="oytf-display font-hero">
            YOUR ROLE,
            <br />
            <span>YOUR WAY.</span>
          </h1>
          <p>
            Choose how you want to be part of Ogbor Youth Tech Fest. Skill-Up
            registration opens the learner form, volunteer applications are
            completed here, and the exhibitor option opens a short form.
          </p>
        </div>

        <div className="oytf-involve-grid">
          {options.map((option) => (
            <article
              key={option.key}
              className={`oytf-involve-card ${option.tone}`}
            >
              <div className="oytf-involve-top">
                <span className="oytf-involve-index">{option.index}</span>
              </div>
              <h2>{option.title}</h2>
              <p>{option.description}</p>
              {option.href.startsWith("/") ? (
                <Link
                  href={option.href}
                  className="oytf-button oytf-card-button"
                >
                  {option.cta} <span aria-hidden="true">↗</span>
                </Link>
              ) : (
                <a
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oytf-button oytf-card-button"
                >
                  {option.cta} <span aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          ))}
        </div>

        <p className="oytf-form-note" style={{ marginTop: 24 }}>
          Need help? Email{" "}
          <a href="mailto:ogboryouthtechfest@gmail.com">
            ogboryouthtechfest@gmail.com
          </a>
          . <Link href="/">Back to home</Link>
        </p>
      </section>
    </main>
  );
}
