import About from "./About";
import Objectives from "./Objectives";
import Programme from "./Programme";
import Experience from "./Experience";
import SkillUp from "./SkillUp";
import GetInvolved from "./GetInvolved";
import Partners from "./Partners";
import SaveTheDate from "./SaveTheDate";
import Faq from "./Faq";
import Footer from "./Footer";

export default function Landing() {
  return (
    <div className="relative overflow-hidden bg-brand-sun text-brand-ink font-hero">
      <About />
      <Objectives />
      <Programme />
      <Experience />
      <SkillUp />
      <GetInvolved />
      <Partners />
      <SaveTheDate />
      <Faq />
      <Footer />
    </div>
  );
}
