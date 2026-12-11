export default function SaveTheDate() {
  return (
    <section
      className="bg-brand-sun px-[5%] pb-[25px] pt-[31px] text-brand-ink lg:px-[max(5%,calc((100%-1120px)/2))]"
      id="save-the-date"
    >
      <div className="flex justify-between gap-5 text-[8px] font-black uppercase leading-[1.5] tracking-[0.13em]">
        <span>SAVE THE DATE</span>
        <span>OGBOR HILL, ABA · ABIA STATE</span>
      </div>

      <div className="flex items-center justify-between gap-7 py-[18px] pb-3">
        <h2 className="m-0 font-hero text-[clamp(80px,15vw,190px)] font-[950] leading-[0.8] tracking-[-0.11em]">
          DATE<span className="text-brand-forest">·</span>TBA
        </h2>
      </div>

      <div className="flex justify-between gap-5 border-t border-brand-forest/35 pt-[13px] text-[8px] font-black uppercase leading-[1.5] tracking-[0.13em]">
        <span>VENUE &amp; EVENT TIME TO BE ANNOUNCED</span>
        <span>1,000 EXPECTED PARTICIPANTS</span>
      </div>
    </section>
  );
}
