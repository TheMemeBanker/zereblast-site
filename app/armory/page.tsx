import type { Metadata } from "next";
import PageHero, { SectionHead } from "@/components/PageHero";
import { Medals } from "@/components/Progression";
import { ArmoryBay } from "@/components/Sectors";

export const metadata: Metadata = {
  title: "Your Stash",
  description: "Your ZEREBLAST player card, loadout and badges: equip blaster colours, titles and card frames you've unlocked in Season 01.",
};

export default function ArmoryPage() {
  return (
    <>
      <PageHero n="04" title="YOUR" accent="STASH" lede="Your player card, your loadout and your badges. They live in this browser and nowhere else." />
      <section className="zone" style={{ borderTop: 0 }}>
        <div className="wrap">
          <SectionHead n="A" k="PLAYER CARD + LOADOUT" title={<>SUIT <span className="heat-text">UP</span></>} lede="Swap blaster colours, titles and frames. The blaster colour is the one the game paints your shots with." />
          <ArmoryBay />
        </div>
      </section>
      <section className="zone zone-2">
        <div className="wrap">
          <SectionHead n="B" k="BADGES" title={<>THIRTEEN <span className="heat-text">BADGES</span></>} lede="Earned in the game, never bought." />
          <Medals />
        </div>
      </section>
    </>
  );
}
