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
    <div className="plate split" style={{ overflow: "hidden" }}>
      <div className="pad" style={{ position: "relative" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          <span className={`tag ${state === "live" ? "tag-cool" : "tag-ghost"}`}>
            {state === "live" ? <span className="live cool" style={{ width: 7, height: 7, background: "var(--char)" }} /> : null} {state === "live" ? "LIVE ON-CHAIN" : state === "loading" ? "READING THE CHAIN…" : "RPC UNREACHABLE · VERIFY BELOW"}
          </span>
          <span className="tag tag-ghost">READ ON EVERY PAGE LOAD</span>
        </div>
        <div className="k-label" style={{ marginTop: 26 }}>RESERVE BALANCE</div>
        <div className="display" style={{ fontSize: "clamp(52px, 8vw, 112px)", marginTop: 10, letterSpacing: "-0.04em" }}>
          {balance !== null ? (
            <>
              <span className="heat-text">{fmt(balance)}</span>
            </>
          ) : (
            <span style={{ color: "var(--line-2)" }}>—</span>
          )}
        </div>
        <div className="display display-8" style={{ fontSize: "clamp(18px, 2.2vw, 26px)", marginTop: 6 }}>$ZEREBRO</div>
        <p style={{ margin: "18px 0 0", lineHeight: 1.6, color: "var(--fg-2)", maxWidth: 560 }}>
          Set aside for holders and daily players, to be claimed on-chain at game launch. The number above is read straight from the wallet every time this page loads, never typed in by hand. It is a plan, not a guarantee.
        </p>
      </div>
      <div className="pad plate-char" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 16, background: "var(--char)", borderLeft: "1px solid var(--line)" }}>
        <div className="eyebrow">RESERVE WALLET</div>
        <div className="mono" style={{ fontWeight: 500, fontSize: 14, wordBreak: "break-all", lineHeight: 1.6, color: "var(--bone)" }}>{RESERVE_WALLET}</div>
        <a className="btn btn-heat" href={`https://solscan.io/account/${RESERVE_WALLET}`} target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start" }}>
          VERIFY ON SOLSCAN <Arrow />
        </a>
        <div className="mono" style={{ fontSize: 11, letterSpacing: ".12em", color: "var(--slag)" }}>DON&apos;T TRUST THE PAGE · CHECK THE CHAIN</div>
      </div>
    </div>
  );
}
