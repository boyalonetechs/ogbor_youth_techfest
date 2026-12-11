import Image from "next/image";
import SectionKicker from "./SectionKicker";
import { panels } from "./content";

export default function Programme() {
  return (
    <section
      className="bg-brand-green px-[5%] py-[88px] text-white lg:px-[max(5%,calc((100%-1120px)/2))]"
      id="programme"
    >
      <div className="[&>div]:border-white/20 [&>div]:text-white/70">
        <SectionKicker
          label="ON THE AGENDA"
          right="CONVERSATIONS THAT MOVE US"
        />
      </div>

      <div className="flex flex-col gap-6 pb-11 pt-[43px] lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-hero text-[clamp(42px,6vw,76px)] font-[950] uppercase leading-[0.86] tracking-[-0.085em] text-balance">
          BIG QUESTIONS.
          <br />
          <span className="text-[#a0a397]">REAL POSSIBILITIES.</span>
        </h2>
        <p className="max-w-[220px] pb-1.5 text-[13px] leading-[1.7] text-white/75">
          Two conversations about what’s next — and how we can build it
          together.
        </p>
      </div>

      <div className="border-t border-white/20">
        {panels.map((panel) => (
          <article
            className="grid grid-cols-[86px_minmax(0,1fr)] items-start gap-4 border-b border-white/20 py-6 sm:grid-cols-[108px_minmax(0,1fr)_28px] sm:gap-6 lg:grid-cols-[132px_minmax(0,1fr)_35px] lg:gap-8"
            key={panel.n}
          >
            <div className="flex flex-col gap-3">
              <div className="overflow-hidden border border-white/20 bg-black/10 aspect-[3/2] w-[76px] sm:w-[108px] lg:w-[132px]">
                <Image
                  src={panel.image}
                  alt=""
                  width={240}
                  height={160}
                  sizes="(max-width: 620px) 76px, 132px"
                  className="h-full w-full object-cover grayscale contrast-110"
                />
              </div>
              <div className="flex flex-col gap-3 text-[8px] font-extrabold tracking-[0.12em] text-white/70">
                {panel.n}
                <span className="text-[24px] leading-none text-white sm:text-[28px]" aria-hidden="true">✳</span>
              </div>
            </div>

            <div>
              <h3 className="mb-3 max-w-[640px] font-hero text-[clamp(20px,2.6vw,30px)] font-[950] uppercase leading-[0.95] tracking-[-0.06em]">
                {panel.title}
              </h3>
              <p className="mb-4 text-[12px] leading-[1.7] text-white/72">{panel.sub}</p>
              <div className="flex flex-wrap gap-2">
                {panel.tags.map((tag) => (
                  <span
                    className="rounded-full border border-white/30 px-[11px] py-[7px] text-[9px] font-bold leading-[1.3] text-white/85"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <span className="hidden self-start text-[28px] leading-none text-white sm:block" aria-hidden="true">
              ↗
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
