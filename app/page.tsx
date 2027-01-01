import Link from "next/link";
import { Arrow } from "@/components/Brand";
import { Band, HomeCta, HomeHero, NextUnlocks, TodayPanel } from "@/components/Home";
import { Steps } from "@/components/Manual";
import { SectionHead } from "@/components/PageHero";
import RewardsReserve from "@/components/RewardsReserve";
import TokenPanel from "@/components/TokenPanel";
import ZerebroBuy from "@/components/ZerebroBuy";
import { SECTORS } from "@/lib/site";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Band />

      {/* ------------------------------------------------ 01 the token + the reserve */}
      <section className="zone">
        <div className="glow-tl" aria-hidden="true" />
        <div className="wrap" style={{ position: "relative" }}>
          <SectionHead
            n="01"
            k="THE TOKENS"
            title={<>LIVE ON <span className="heat-text">CHAIN</span></>}
            lede="$ZEREBLAST, plus the $ZEREBRO rewards reserve read straight from the wallet on every visit."
            right={<Link href="/reserve/" className="tag" style={{ textDecoration: "none" }}>OPEN PAGE 06 →</Link>}
          />
          <div style={{ marginBottom: 22 }}>
            <TokenPanel />
          </div>
          <RewardsReserve />
          <div style={{ marginTop: 22 }}>
            <ZerebroBuy />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 02 today */}
      <section className="zone zone-2">
        <div className="wrap">
          <SectionHead n="02" k="DAILY DROP" title={<>TODAY&apos;S <span className="heat-text">EDITION</span></>} lede="A free crate and three fresh dares, every day. Everything reprints at 00:00 UTC." />
          <TodayPanel />
        </div>
      </section>

      {/* ------------------------------------------------ 03 the loop */}
      <section className="zone zone-bone">
        <div className="wrap">
          <SectionHead n="03" k="THE LOOP" title={<>HOW IT <span className="heat-text">HITS</span></>} lede="Three moves. Every run feeds the next one." />
          <Steps />
        </div>
      </section>

      {/* ------------------------------------------------ 04 the ascent */}
      <section className="zone">
        <div className="wrap split" style={{ gap: "clamp(28px, 5vw, 64px)", alignItems: "start" }}>
          <div>
            <SectionHead n="04" k="THE CLIMB" title={<>WHAT&apos;S <span className="heat-text">NEXT</span></>} />
            <p className="lede" style={{ maxWidth: 480 }}>
              Fifteen unlocks between level 2 and level 16: blaster colours the game really fires, player titles and card frames. Earned by playing, never sold.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}>
              <Link href="/ascent/" className="btn btn-heat">SEE THE CLIMB <Arrow /></Link>
              <Link href="/armory/" className="btn btn-line">OPEN YOUR STASH</Link>
            </div>
          </div>
          <NextUnlocks />
        </div>
      </section>

      {/* ------------------------------------------------ 05 sector directory */}
      <section className="zone zone-2">
        <div className="wrap">
          <SectionHead n="05" k="CONTENTS" title={<>SIX <span className="heat-text">PAGES</span></>} lede="Everything in this issue of zereblast.org, one tap away." />
          <div className="sectors">
            {SECTORS.map((s) => (
              <Link key={s.href} href={s.href} className="sector">
                <span className="ghost" aria-hidden="true">{s.n}</span>
                <span className="no">
                  <span>PAGE {s.n}</span>
                  <span>{s.label}</span>
                </span>
                <span className="t">{s.title}</span>
                <span className="d">{s.blurb}</span>
                <span className="go">
                  TURN TO IT <Arrow size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeCta />
    </>
  );
}
