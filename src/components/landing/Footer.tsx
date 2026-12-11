import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#20221b] px-[5%] pb-[18px] pt-12 text-white lg:px-[max(5%,calc((100%-1120px)/2))]" id="contact">
      <div className="grid gap-10 pb-11 lg:grid-cols-[1.4fr_1fr_0.8fr] lg:gap-[8%]">
        <div>
          <Link className="inline-flex items-baseline gap-[5px]" href="/" aria-label="Ogbor Youth Tech Fest home">
            <Image src="/l.png" alt="Ogbor Youth Tech Fest" width={1586} height={518} className="h-10 w-auto" />
          </Link>
          <p className="mt-[18px] text-[10px] leading-[1.8] text-[#b7b8af]">
            Unlocking a new digital era.
            <br />
            Empowering youths. Inspiring innovation.
            <br />
            Creating opportunities.
          </p>
          <p className="mt-2 text-[10px] leading-[1.8] text-[#77796f]">
            Organised by DP Hub &amp; Tech by Leadpath
            <br />
            Organised by Dphub and Tech LTD
            <br />
            5 Umuola Road, Ogbor Hill, Aba, Abia State.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2.5">
          <span className="mb-2 text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#a8aa9f]">LET’S TALK</span>
          <a className="text-[14px] font-extrabold leading-[1.4] hover:text-brand-sun" href="mailto:ogboryouthtechfest@gmail.com">
            ogboryouthtechfest@gmail.com
          </a>
          <a className="text-[14px] font-extrabold leading-[1.4] hover:text-brand-sun" href="tel:+2348063917367">
            09012601449
          </a>
          <small className="mt-2 text-[9px] leading-[1.6] text-[#a8aa9f]">
            Have questions or want to partner with us?
            <br />
            We would love to hear from you.
          </small>
        </div>

        <div className="flex flex-col items-start gap-2.5">
          <span className="mb-2 text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#a8aa9f]">FOLLOW THE JOURNEY</span>
          <a className="text-[10px] leading-[1.4] hover:text-brand-sun" href="https://www.instagram.com/dphubandtech?rpxt=NTBnbmowY3Frdmdp&utm_source=qr" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a className="text-[10px] leading-[1.4] hover:text-brand-sun" href="https://www.facebook.com/share/1BpzL4bmZ4/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a className="text-[10px] leading-[1.4] hover:text-brand-sun" href="https://www.tiktok.com/@dphubandtech" target="_blank" rel="noopener noreferrer">TikTok</a>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-3 border-t border-white/20 pt-[14px] text-[7px] font-bold uppercase tracking-[0.1em] text-[#a8aa9f]">
        <span>© OGBOR YOUTH TECH FEST</span>
        <span>ORGANISED BY DP HUB &amp; TECH BY LEADPATH</span>
        <a href="#home" className="hover:text-brand-sun">BACK TO TOP</a>
      </div>
    </footer>
  );
}
