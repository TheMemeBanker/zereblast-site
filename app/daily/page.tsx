import type { Metadata } from "next";
import PageHero, { SectionHead } from "@/components/PageHero";
import HeatCache from "@/components/HeatCache";
import { Ops } from "@/components/Progression";
import { BurnStreak } from "@/components/Sectors";

export const metadata: Metadata = {
  title: "Daily Heat",
  description: "Vent today's free ZEREBLAST heat cache, clear three daily ops for bonus XP and keep your burn streak alive. Resets at 00:00 UTC.",
};

export default function DailyPage() {
  return (
    <>
      <PageHero n="02" title="DAILY" accent="HEAT" lede="A free heat cache, three fresh ops and your burn streak. Everything on this page resets at 00:00 UTC." />
      <section className="zone" style={{ borderTop: 0 }}>
        <div className="wrap">
          <SectionHead n="A" k="THE CACHE" title={<>VENT THE <span className="heat-text">CACHE</span></>} lede="Free XP, once a day. No run required." />
          <HeatCache />
        </div>
      </section>
      <section className="zone zone-bone">
        <div className="wrap">
          <SectionHead n="B" k="DAILY OPS" title="THREE OPS" lede="Clock in is always one of them. The other two rotate with the UTC date. Each pays +300 XP; clear all three for a +500 XP full sweep." />
          <Ops />
        </div>
      </section>
      <section className="zone">
        <div className="wrap">
          <SectionHead n="C" k="STREAK" title={<>KEEP IT <span className="heat-text">BURNING</span></>} />
          <BurnStreak />
        </div>
      </section>
    </>
  );
}
