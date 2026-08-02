import { BeforeAfterSlider } from "@/components/motion/BeforeAfterSlider";
import { Reveal } from "@/components/motion/Reveal";

export function BeforeAfterSection() {
  return (
    <section className="before-after section" aria-labelledby="before-after-title">
      <div className="shell">
        <div className="section-heading compact-heading">
          <Reveal><div><p className="eyebrow"><span>04</span> I njëjti projekt</p><h2 id="before-after-title">Nga komponentët<br />te <em>forma finale.</em></h2></div></Reveal>
          <Reveal delay={100}><p>Rrëshqit kontrollin ose përdor tastet me shigjeta. Të dyja pamjet vijnë nga reel-i zyrtar i të njëjtit projekt E‑Class.</p></Reveal>
        </div>
        <Reveal delay={130}><BeforeAfterSlider /></Reveal>
        <p className="comparison-caption"><span>Mercedes-Benz E-Class 2016</span><span>I njëjti projekt · këndet ndryshojnë lehtë</span></p>
      </div>
    </section>
  );
}
