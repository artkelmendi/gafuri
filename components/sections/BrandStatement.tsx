import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { sitePath } from "@/lib/site";

export function BrandStatement() {
  return (
    <section className="brand-statement section" id="deklarata" aria-labelledby="statement-title">
      <div className="statement-wordmark" aria-hidden="true">GAFURI</div>
      <div className="shell statement-grid">
        <Reveal className="statement-mark">
          <Image src={sitePath("/brand/gafuri-crest.svg")} alt="Stema GAFURI Auto Dekor" width={467} height={555} />
        </Reveal>
        <div className="statement-copy">
          <Reveal><p className="eyebrow"><span>Që nga 1991</span> Pejë · Kosovë</p></Reveal>
          <Reveal delay={80}><h2 id="statement-title">Jo vetëm pjesë.<br /><em>Transformim.</em></h2></Reveal>
          <Reveal delay={150}><p>GAFURI e trajton pamjen e veturës si një tërësi: forma, proporcioni, drita dhe montimi duhet të flasin të njëjtën gjuhë.</p></Reveal>
        </div>
        <Reveal className="statement-note" delay={220}>
          <span>01</span>
          <p>Nga një veturë standarde në një prezencë që nuk kalon pa u vërejtur.</p>
        </Reveal>
      </div>
    </section>
  );
}
