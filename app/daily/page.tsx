import type { Metadata } from "next";
import PageHero, { SectionHead } from "@/components/PageHero";
import HeatCache from "@/components/HeatCache";
import { Ops } from "@/components/Progression";
import { BurnStreak } from "@/components/Sectors";

export const metadata: Metadata = {
  title: "Daily Drop",
  description: "Crack today's free ZEREBLAST crate, take on three daily dares for bonus XP and keep your streak alive. Reprints at 00:00 UTC.",
};

export default function DailyPage() {
  return (
    <>
      <PageHero n="02" title="DAILY" accent="DROP" lede="A free crate, three fresh dares and your streak. Everything on this page reprints at 00:00 UTC." />
      <section className="zone" style={{ borderTop: 0 }}>
        <div className="wrap">
          <SectionHead n="A" k="THE CRATE" title={<>CRACK THE <span className="heat-text">CRATE</span></>} lede="Free XP, once a day. No run required." />
          <HeatCache />
        </div>
      </section>
      <section className="zone zone-bone">
        <div className="wrap">
          <SectionHead n="B" k="DAILY DARES" title={<>THREE <span className="heat-text">DARES</span></>} lede="Clock in is always one of them. The other two rotate with the UTC date. Each pays +300 XP; land all three for a +500 XP clean sheet." />
          <Ops />
        </div>
      </section>
      <section className="zone">
        <div className="wrap">
          <SectionHead n="C" k="STREAK" title={<>DON&apos;T BREAK THE <span className="heat-text">STREAK</span></>} />
          <BurnStreak />
        </div>
      </section>
    </>
  );
}
