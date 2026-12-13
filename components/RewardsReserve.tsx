"use client";

import { useEffect, useState } from "react";
import { Arrow } from "./Brand";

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
  const [state, setState] = useState<"loading" | "live" | "offline">("loading");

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
            setState("live");
            return;
          }
        } catch {
          /* next RPC; the panel still renders with the verify link */
        }
      }
      if (!cancelled) setState("offline");
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="panel" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", alignItems: "stretch" }}>
      <div style={{ padding: "clamp(22px, 3vw, 34px)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          <span className="tag tag-jet">
            {state === "live" ? <span className="live" style={{ width: 7, height: 7 }} /> : null} {state === "live" ? "LIVE ON-CHAIN" : state === "loading" ? "READING THE CHAIN…" : "RPC UNREACHABLE · VERIFY BELOW"}
          </span>
          <span className="tag tag-ghost">READ ON EVERY PAGE LOAD</span>
        </div>
        <div className="mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".16em", color: "var(--muted)", marginTop: 22 }}>RESERVE BALANCE</div>
        <div className="display" style={{ fontSize: "clamp(56px, 8vw, 104px)", marginTop: 6 }}>
          {balance !== null ? (
            <>
              {fmt(balance)} <span className="hl">$ZEREBRO</span>
            </>
          ) : (
            <span style={{ color: "var(--line-2)" }}>— $ZEREBRO</span>
          )}
        </div>
        <p style={{ margin: "16px 0 0", lineHeight: 1.55, color: "var(--ink-2)", maxWidth: 560 }}>
          Set aside for holders and daily players, claimed on-chain at game launch. The number above is read straight from the wallet every time this page loads. It is a plan, not a guarantee.
        </p>
      </div>
      <div style={{ padding: "clamp(22px, 3vw, 34px)", background: "var(--jet)", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
        <div className="eyebrow">RESERVE WALLET</div>
        <div className="mono" style={{ fontWeight: 700, fontSize: 13, wordBreak: "break-all", lineHeight: 1.6, color: "rgba(255,255,255,.85)" }}>{RESERVE_WALLET}</div>
        <a className="btn btn-volt" href={`https://solscan.io/account/${RESERVE_WALLET}`} target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start" }}>
          VERIFY ON SOLSCAN <Arrow />
        </a>
      </div>
    </div>
  );
}
