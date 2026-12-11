import SectionKicker from "./SectionKicker";
import { faqs } from "./content";

export default function Faq() {
  return (
    <section className="bg-transparent px-[5%] py-[88px] text-brand-ink lg:px-[max(5%,calc((100%-1120px)/2))]" id="faq">
      <SectionKicker
        label="GOOD TO KNOW"
        right="QUESTIONS, ANSWERED"
      />

      <div className="grid gap-10 pt-[43px] lg:grid-cols-[0.8fr_1.2fr] lg:gap-[10%]">
        <h2 className="font-hero text-[clamp(48px,6vw,64px)] font-[950] uppercase leading-[0.86] tracking-[-0.085em] text-balance">
          THE
          <br />
          <span className="text-[#989c8b]">DETAILS.</span>
        </h2>

        <div>
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-t border-brand-ink/18 py-[15px] last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13px] font-extrabold leading-[1.4] text-brand-ink [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <span aria-hidden="true" className="text-[22px] font-normal leading-none text-brand-forest transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-[560px] text-[13px] leading-[1.75] text-brand-ink/70">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
