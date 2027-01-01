import type { Metadata } from "next";
import PageHero, { SectionHead } from "@/components/PageHero";
import RewardsReserve from "@/components/RewardsReserve";
import TokenPanel from "@/components/TokenPanel";
import ZerebroBuy from "@/components/ZerebroBuy";
import { CA } from "@/components/ca";

export const metadata: Metadata = {
  title: "The Reserve",
  description: "The $ZEREBRO rewards reserve behind ZEREBLAST, read live from the Solana chain on every visit, with a link to verify it yourself.",
};

const POINTS = [
  { t: "READ, NOT TYPED", b: "The balance is fetched from a public Solana RPC each time the page loads. Nobody edits that number by hand." },
  { t: "VERIFY IT YOURSELF", b: "The wallet address is printed in full with a Solscan link. If the page and the chain ever disagree, trust the chain." },
  { t: "A PLAN, NOT A PROMISE", b: "The reserve is set aside for holders and daily players to claim on-chain at game launch. Plans can change; nothing here is a guarantee." },
];

export default function ReservePage() {
  return (
    <>
      <PageHero n="06" title="THE" accent="RESERVE" lede="The $ZEREBRO rewards reserve, read live from the chain, and the $ZEREBLAST token behind the game." />
      <section className="zone" style={{ borderTop: 0 }}>
        <div className="wrap">
          <SectionHead n="A" k="$ZEREBRO RESERVE" title={<>LIVE <span className="heat-text">BALANCE</span></>} />
          <RewardsReserve />
          <div className="loop" style={{ marginTop: 16 }}>
            {POINTS.map((p, i) => (
              <div key={p.t} className="plate">
                <div className="step-n heat-text" style={{ fontSize: 44 }}>{String(i + 1).padStart(2, "0")}</div>
                <div className="step-t" style={{ fontSize: 19 }}>{p.t}</div>
                <p>{p.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="zone zone-2">
        <div className="wrap">
          <SectionHead n="B" k="BUY $ZEREBRO" title={<>GET <span className="cool-text">$ZEREBRO</span></>} lede="The token the reserve holds, one swap away on Jupiter." />
          <ZerebroBuy />
        </div>
      </section>
      <section className="zone">
        <div className="wrap">
          <SectionHead n="C" k="THE TOKEN" title={<>$ZERE<span className="heat-text">BLAST</span></>} lede={CA ? "Copy the contract address from this card only." : "The contract address goes on this card when it drops."} />
          <TokenPanel />
        </div>
      </section>
    </>
  );
}
