import type { Metadata } from "next";
import PageHero, { SectionHead } from "@/components/PageHero";
import { Medals } from "@/components/Progression";
import { ArmoryBay } from "@/components/Sectors";

export const metadata: Metadata = {
  title: "The Armory",
  description: "Your ZEREBLAST ID plate, loadout and medals: equip blaster colours, titles and plate frames you've unlocked in Season 01.",
};

export default function ArmoryPage() {
  return (
    <>
      <PageHero n="04" title="THE" accent="ARMORY" lede="Your ID plate, your loadout and your medals. They live in this browser and nowhere else." />
      <section className="zone" style={{ borderTop: 0 }}>
        <div className="wrap">
          <SectionHead n="A" k="ID PLATE + LOADOUT" title={<>SUIT <span className="heat-text">UP</span></>} lede="Swap blaster colours, titles and frames. The blaster colour is the one the game paints your shots with." />
          <ArmoryBay />
        </div>
      </section>
      <section className="zone zone-2">
        <div className="wrap">
          <SectionHead n="B" k="MEDALS" title="THIRTEEN MEDALS" lede="Earned in the game, never bought." />
          <Medals />
        </div>
      </section>
    </>
  );
}
