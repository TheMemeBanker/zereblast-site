"use client";

import { useState } from "react";
import { Arrow } from "./Brand";
import EntityMark from "./EntityMark";
import { ZEREBRO_BUY_URL, ZEREBRO_CA, ZEREBRO_CHART_URL } from "./ca";

/** Buy $ZEREBRO: the address (tap to copy), a Jupiter swap link and the chart. One source: components/ca.ts. */
export default function ZerebroBuy() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    try {
      void navigator.clipboard?.writeText(ZEREBRO_CA);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* the address stays selectable on screen */
    }
  };
  return (
    <div id="zerebro" className="plate plate-cool split" style={{ overflow: "hidden", scrollMarginTop: 110 }}>
      <div className="pad" style={{ display: "flex", alignItems: "center", gap: 26, flexWrap: "wrap" }}>
        <span style={{ display: "grid", placeItems: "center", width: 132, height: 150, flex: "none", background: "var(--coolant)", clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)" }}>
          <span style={{ display: "grid", placeItems: "center", width: 124, height: 141, background: "var(--char)", clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)" }}>
            <EntityMark size={84} />
          </span>
        </span>
        <div style={{ minWidth: 0, flex: "1 1 240px" }}>
          <div className="eyebrow">THE PARENT TOKEN · SOLANA</div>
          <div className="display" style={{ fontSize: "clamp(32px, 4vw, 48px)", marginTop: 14 }}>
            BUY <span className="cool-text">$ZEREBRO</span>
          </div>
          <p style={{ margin: "14px 0 0", lineHeight: 1.6, color: "var(--fg-2)", maxWidth: 460 }}>
            The Zerebro token, and the same coin the rewards reserve holds. Swap SOL for it on Jupiter. Only ever copy the address from this card, never from a wallet history or an explorer.
          </p>
        </div>
      </div>
      <div className="pad plate-char" style={{ background: "var(--char)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, borderLeft: "1px solid var(--line)" }}>
        <div className="eyebrow">$ZEREBRO CONTRACT ADDRESS · TAP TO COPY</div>
        <button
          type="button"
          onClick={copy}
          className="mono"
          style={{ textAlign: "left", wordBreak: "break-all", padding: "16px 18px", border: `1px solid ${copied ? "transparent" : "rgba(243,234,220,.22)"}`, background: copied ? "var(--coolant)" : "transparent", color: copied ? "var(--char)" : "var(--bone)", fontWeight: 600, fontSize: 14, lineHeight: 1.6, cursor: "pointer", transition: "background .15s ease, color .15s ease" }}
          title="Click to copy"
          aria-label="Copy the $ZEREBRO contract address"
        >
          {ZEREBRO_CA}
        </button>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <a className="btn btn-sm btn-cool" href={ZEREBRO_BUY_URL} target="_blank" rel="noopener noreferrer">BUY ON JUPITER <Arrow size={14} /></a>
          <button type="button" onClick={copy} className="btn btn-sm btn-bone">{copied ? "COPIED" : "COPY CA"}</button>
          <a className="btn btn-sm btn-line" href={ZEREBRO_CHART_URL} target="_blank" rel="noopener noreferrer">CHART <Arrow size={14} /></a>
        </div>
      </div>
    </div>
  );
}
