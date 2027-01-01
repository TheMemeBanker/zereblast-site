import type { Metadata } from "next";
import PageHero, { SectionHead } from "@/components/PageHero";
import { Bests, LaunchPad, RunLog } from "@/components/Sectors";
import { Controls, Perks } from "@/components/Manual";

export const metadata: Metadata = {
  title: "The Arcade",
  description: "Start a run of ZEREBLAST, check your personal bests and read your run log. Free, in the browser, no account.",
};

export default function PlayPage() {
  return (
    <>
      <PageHero n="01" title="THE" accent="ARCADE" lede="The game, your personal bests and every run you've finished in this browser. Press start here or from any page on the site." />
      <section className="zone" style={{ borderTop: 0 }}>
        <div className="wrap">
          <LaunchPad />
        </div>
      </section>
      <section className="zone zone-2">
        <div className="wrap">
          <SectionHead n="A" k="PERSONAL BESTS" title={<>YOUR <span className="heat-text">RECORDS</span></>} lede="Read live from this browser. They update the second a run ends." />
          <Bests />
        </div>
      </section>
      <section className="zone">
        <div className="wrap">
          <SectionHead n="B" k="RUN LOG" title="LAST 15 RUNS" lede="Newest first. Your best run in the list gets the highlighter." />
          <RunLog />
        </div>
      </section>
      <section className="zone zone-2">
        <div className="wrap">
          <SectionHead n="C" k="QUICK BRIEF" title={<>BEFORE YOU <span className="heat-text">FLY</span></>} lede="The controls, the rules and the six upgrades you'll be offered every third wave." />
          <div className="grid-2" style={{ alignItems: "start" }}>
            <Controls />
            <div>
              <div className="k-label" style={{ marginBottom: 12 }}>THE SIX UPGRADES</div>
              <Perks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
