import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const steps = [
  ["01", "Dërgo modelin", "Na trego modelin dhe vitin e veturës."],
  ["02", "Zgjidh drejtimin", "Përcakto pamjen ose komponentin që kërkon."],
  ["03", "Konfirmo detajet", "Përshtatja, pjesët dhe çmimi verifikohen direkt."],
  ["04", "Montimi", "Automjeti dhe komponentët takohen në punishte."],
  ["05", "Dorëzimi final", "Transformimi përfundon vetëm kur pamja është e plotë."],
] as const;

export function Process() {
  return (
    <section className="process section" aria-labelledby="process-title">
      <div className="shell">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow"><span>07</span> Rruga deri te rezultati</p><h2 id="process-title">Pesë hapa.<br /><em>Një transformim.</em></h2></div>
        </div>
        <ol className="process-list">
          {steps.map(([number, title, copy], index) => (
            <Reveal as="li" key={number} delay={index * 55}>
              <span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div>{index < steps.length - 1 && <ArrowRight aria-hidden="true" />}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
