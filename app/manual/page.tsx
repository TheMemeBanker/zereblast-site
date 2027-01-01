import type { Metadata } from "next";
import PageHero, { SectionHead } from "@/components/PageHero";
import { Controls, Faq, Perks, Roster, ScoreTable, Steps } from "@/components/Manual";

export const metadata: Metadata = {
  title: "How to Blast",
  description: "How to play ZEREBLAST: controls, rules, the villain roster, all six upgrades, scoring and XP, plus answers to common questions.",
};

export default function ManualPage() {
  return (
    <>
      <PageHero n="05" title="HOW TO" accent="BLAST" lede="Everything you need for your first run, and everything that's trying to end it." />
      <section className="zone" style={{ borderTop: 0 }}>
        <div className="wrap">
          <SectionHead n="A" k="THE LOOP" title={<>THREE <span className="heat-text">MOVES</span></>} />
          <Steps />
        </div>
      </section>
      <section className="zone zone-2">
        <div className="wrap">
          <SectionHead n="B" k="CONTROLS + ROSTER" title={<>MEET THE <span className="heat-text">CAST</span></>} />
          <div className="grid-2" style={{ alignItems: "start" }}>
            <Controls />
            <Roster />
          </div>
        </div>
      </section>
      <section className="zone zone-bone">
        <div className="wrap">
          <SectionHead n="C" k="UPGRADES" title="SIX UPGRADES" lede="Every third wave the run pauses and offers three. Pick with a tap or 1 · 2 · 3. They stack until the run ends." />
          <Perks />
        </div>
      </section>
      <section className="zone">
        <div className="wrap split" style={{ gap: "clamp(24px, 4vw, 56px)", alignItems: "start" }}>
          <div>
            <SectionHead n="D" k="FAQ" title={<>STRAIGHT <span className="heat-text">ANSWERS</span></>} />
            <Faq />
          </div>
          <ScoreTable />
        </div>
      </section>
    </>
  );
}
