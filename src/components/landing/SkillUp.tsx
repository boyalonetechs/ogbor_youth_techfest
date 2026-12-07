import Link from "next/link";
import SectionKicker from "./SectionKicker";

const LEARNER_REGISTRATION_URL = "https://forms.gle/FRke9uzKncEhu6xv6";
const HOST_CENTRE_URL =
  "mailto:ogboryouthtechfest@gmail.com?subject=Host%20Centre%20Application%20-%20SKILL-UP%20Ogbor%20Hill";

const tracks = [
  "Digital Marketing",
  "Graphic Design",
  "AI Video/Image Generation",
  "Web Development",
  "Data Analytics",
  "Video Editing",
];

const dates = [
  { label: "Programme start", value: "5 December 2026" },
  { label: "Programme ends", value: "20 February 2027" },
  { label: "Duration", value: "8 Saturdays" },
  { label: "Participation fee", value: "₦20,000" },
];

export default function SkillUp() {
  return (
    <section className="oytf-section oytf-objectives" id="skill-up">
      <SectionKicker
        index="04B"
        label="SKILL-UP OGBOR HILL"
        right="POST-EVENT DIGITAL EMPOWERMENT INITIATIVE"
      />

      <div className="oytf-involved-heading">
        <h2 className="oytf-display oytf-display--green font-hero">
          8 SATURDAYS.
          <br />
          <span>6 DIGITAL SKILLS.</span>
        </h2>
        <p>
          Empowering 1,000 young people across Ogbor Hill with practical,
          marketable digital skills and real opportunities after Ogbor Youth
          Tech Fest 2026.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dates.map((item) => (
          <article
            key={item.label}
            className="border border-black bg-white p-5 shadow-[6px_6px_0_#000]"
          >
            <p className="m-0 text-[8px] font-black uppercase tracking-[0.12em] text-black/55">
              {item.label}
            </p>
            <p className="mt-3 mb-0 font-hero text-[28px] font-black uppercase leading-[0.95] tracking-[-0.06em] text-brand-ink">
              {item.value}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 border-t border-black/15 pt-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="m-0 text-[10px] font-black uppercase tracking-[0.14em] text-brand-forest">
            About Skill-Up
          </p>
          <p className="mt-4 max-w-[680px] text-[15px] leading-[1.85] text-black/72">
            SKILL-UP Ogbor Hill is a post-event digital empowerment initiative
            of Ogbor Youth Tech Fest 2026, organised by DP Hub &amp; Tech by
            Leadpath. Over eight Saturdays, each participant will focus on one
            selected course, receive hands-on instruction, complete practical
            assignments and develop a project that demonstrates their acquired
            competence.
          </p>
          <p className="mt-4 max-w-[680px] text-[15px] leading-[1.85] text-black/72">
            Beyond training, outstanding learners will be considered for
            internship placements, mentorship and other professional
            opportunities through our network of partner organisations.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={LEARNER_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="oytf-button"
            >
              REGISTER AS A LEARNER <span aria-hidden="true">↗</span>
            </a>
            <Link href="/skill-up" className="oytf-button oytf-button--outline">
              LEARN MORE <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="border border-black bg-[#f7f5ea] p-6 shadow-[6px_6px_0_#000]">
          <p className="m-0 text-[10px] font-black uppercase tracking-[0.14em] text-brand-forest">
            Choose your learning track
          </p>
          <p className="mt-3 mb-4 text-[13px] leading-[1.7] text-black/65">
            Each learner selects one course from the six available training
            tracks.
          </p>
          <ul className="m-0 list-none space-y-0 p-0">
            {tracks.map((track, index) => (
              <li
                key={track}
                className="flex items-center gap-3 border-t border-black/15 py-3 text-[12px] font-bold text-brand-ink"
              >
                <span className="w-6 text-[9px] font-black tracking-[0.08em] text-brand-forest">
                  0{index + 1}
                </span>
                {track}
              </li>
            ))}
          </ul>
          <a
            href={HOST_CENTRE_URL}
            className="mt-5 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.1em] text-brand-ink underline decoration-black/25 underline-offset-4 hover:text-brand-forest"
          >
            Apply to become a host centre <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
