"use client";

import { useEffect, useState } from "react";

/**
 * $ZEREBRO rewards reserve. The balance is fetched LIVE from the chain on every
 * page load and never hardcoded, so the panel can only show what the wallet
 * holds. The Solscan link is there so anyone can check it independently.
 */
const RESERVE_WALLET = "BZfRPexCoXMsFLvbYqn8C4PvTLH5KRaxpsFHynMTGQoN";
// The wallet's ZEREBRO token account (deterministic for wallet+mint). Public
// RPCs 403 browser getTokenAccountsByOwner; plain getAccountInfo passes.
const RESERVE_TOKEN_ACCOUNT = "5ZurRsJkvFUvK2rxt9pcWBwgUYM7Bk8RCcnqis8sSU6S";
const RPCS = ["https://solana-rpc.publicnode.com", "https://api.mainnet-beta.solana.com"];

function fmt(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return Math.round(n / 1_000) + "K";
  return String(Math.round(n));
}

export default function RewardsReserve() {
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const rpc of RPCS) {
        try {
          const res = await fetch(rpc, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "getAccountInfo", params: [RESERVE_TOKEN_ACCOUNT, { encoding: "jsonParsed" }] }),
            signal: AbortSignal.timeout(8000),
          });
          if (!res.ok) continue;
          const data = await res.json();
          const amt = data?.result?.value?.data?.parsed?.info?.tokenAmount?.uiAmount;
          if (typeof amt === "number" && !cancelled) {
            setBalance(amt);
            return;
          }
        } catch {
          /* next RPC; the panel still renders with the verify link */
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="card" style={{ position: "relative", overflow: "hidden", padding: "clamp(20px, 3vw, 32px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 24, alignItems: "center", background: "linear-gradient(135deg, #fff, #f1eaff)" }}>
      <div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
          <span className="chip chip-mint">
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--ink)", display: "inline-block" }} aria-hidden="true" /> LIVE ON-CHAIN
          </span>
          <span className="chip">READ ON EVERY PAGE LOAD</span>
        </div>
        <div className="sticker" style={{ fontSize: "clamp(40px, 6.4vw, 76px)", marginTop: 16, ["--fill" as string]: "var(--grape-hi)" }}>
          {balance !== null ? `${fmt(balance)} $ZEREBRO` : "VERIFY ON-CHAIN"}
        </div>
        <p style={{ margin: "14px 0 0", lineHeight: 1.55, color: "var(--ink-2)", maxWidth: 540 }}>
          Set aside for holders and daily players, claimed on-chain at game launch. The number above is read straight from the wallet every time this page loads. It is a plan, not a guarantee.
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        <a className="btn btn-grape" href={`https://solscan.io/account/${RESERVE_WALLET}`} target="_blank" rel="noopener noreferrer">
          VERIFY ON SOLSCAN
        </a>
        <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontWeight: 700, fontSize: 12, color: "var(--muted)", wordBreak: "break-all" }}>{RESERVE_WALLET}</div>
      </div>
    </div>
  );
}
