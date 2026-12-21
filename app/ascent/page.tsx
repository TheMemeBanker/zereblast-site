import type { Metadata } from "next";
import PageHero, { SectionHead } from "@/components/PageHero";
import { AscentTrack, RankTable } from "@/components/Ascent";
import { ScoreTable } from "@/components/Manual";

export const metadata: Metadata = {
  title: "The Ascent",
  description: "Season 01 of ZEREBLAST: sixteen levels, eight ranks and fifteen cosmetic unlocks earned from play alone.",
};

export default function AscentPage() {
  return (
    <>
      <PageHero n="03" title="THE" accent="ASCENT" lede="Season 01 runs from level 1 to level 16. Every level from 2 up unlocks something: a blaster colour the game really fires, a pilot title or an ID plate frame." />
      <section className="zone" style={{ borderTop: 0 }}>
        <div className="wrap">
          <SectionHead n="A" k="SEASON 01 TRACK" title={<>FIFTEEN <span className="heat-text">UNLOCKS</span></>} lede="Equip anything you've unlocked in the Armory." />
          <AscentTrack />
        </div>
      </section>
      <section className="zone zone-2">
        <div className="wrap">
          <SectionHead n="B" k="RANKS" title="EIGHT RANKS" lede="Your rank follows your level. Level n needs 1,500 × (n − 1)² total XP." />
          <RankTable />
        </div>
      </section>
      <section className="zone">
        <div className="wrap split" style={{ gap: "clamp(24px, 4vw, 56px)", alignItems: "start" }}>
          <SectionHead n="C" k="XP SOURCES" title={<>WHERE XP <span className="heat-text">COMES FROM</span></>} lede="Every point you score is one XP. Ops, the full sweep and the daily cache stack on top. Nothing is for sale." />
          <ScoreTable />
        </div>
      </section>
    </>
  );
}
