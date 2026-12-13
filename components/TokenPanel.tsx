"use client";

import { useState } from "react";
import { CA, PUMP_URL } from "./ca";
import { Arrow, Mark, Wordmark } from "./Brand";

/**
 * $ZEREBLAST on the page. One source: components/ca.ts.
 * CA set   -> coin card: address box (click to copy), COPY + BUY ON PUMP.FUN.
 * CA empty -> renders nothing. The page does not mount the module without an address.
 */
function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    if (!CA) return;
    try {
      void navigator.clipboard?.writeText(CA);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* the address is still selectable on screen */
    }
  };
  return { copied, copy };
}

export default function TokenPanel() {
  const { copied, copy } = useCopy();
  if (!CA) return null;
  return (
    <div id="token" className="panel" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", alignItems: "stretch", scrollMarginTop: 100 }}>
      <div style={{ padding: "clamp(22px, 3vw, 34px)", display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap" }}>
        <Mark size={104} />
        <div style={{ minWidth: 0, flex: "1 1 220px" }}>
          <div className="eyebrow">THE TOKEN · SOLANA</div>
          <div style={{ marginTop: 10 }}><Wordmark size={44} /></div>
          <p style={{ margin: "14px 0 0", lineHeight: 1.55, color: "var(--ink-2)", maxWidth: 460 }}>
            The coin behind the league. Holders and daily players share the $ZEREBRO rewards vault at game launch. Only ever copy the address from this card, never from a wallet history or an explorer.
          </p>
        </div>
      </div>
      <div style={{ padding: "clamp(22px, 3vw, 34px)", background: "var(--jet)", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div className="eyebrow">CONTRACT ADDRESS · TAP TO COPY</div>
        <button
          type="button"
          onClick={copy}
          className="mono"
          style={{ textAlign: "left", wordBreak: "break-all", padding: "14px 16px", border: `1px solid ${copied ? "var(--volt)" : "var(--line-dk-2)"}`, background: copied ? "var(--volt)" : "transparent", color: copied ? "var(--jet)" : "#fff", fontWeight: 700, fontSize: 14, lineHeight: 1.55, cursor: "pointer", transition: "background-color .15s ease, color .15s ease" }}
          title="Click to copy"
          aria-label="Copy the contract address"
        >
          {CA}
        </button>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <button type="button" onClick={copy} className="btn btn-sm btn-white">{copied ? "COPIED" : "COPY CA"}</button>
          <a className="btn btn-sm btn-volt" href={PUMP_URL} target="_blank" rel="noopener noreferrer">BUY ON PUMP.FUN <Arrow size={14} /></a>
          <a href="#vault" className="mono" style={{ fontWeight: 700, fontSize: 12, letterSpacing: ".08em", color: "var(--volt)" }}>REWARDS VAULT ↓</a>
        </div>
      </div>
    </div>
  );
}

/** Compact "CA" chip: label + full address, click to copy. Renders nothing while the CA is empty. */
export function CaChip() {
  const { copied, copy } = useCopy();
  if (!CA) return null;
  return (
    <button type="button" onClick={copy} title="Click to copy the contract address" aria-label="Copy the contract address" style={{ display: "inline-flex", alignItems: "stretch", maxWidth: "100%", border: "1px solid var(--jet)", background: "var(--paper)", color: "var(--jet)", cursor: "pointer", padding: 0, textAlign: "left", overflow: "hidden" }}>
      <span className="mono" style={{ display: "flex", alignItems: "center", padding: "8px 11px", background: copied ? "var(--volt)" : "var(--jet)", color: copied ? "var(--jet)" : "var(--volt)", fontWeight: 700, fontSize: 12, letterSpacing: ".1em" }}>{copied ? "COPIED" : "CA"}</span>
      <span className="mono" style={{ display: "flex", alignItems: "center", padding: "8px 11px", fontWeight: 700, fontSize: 12, wordBreak: "break-all", lineHeight: 1.45 }}>{CA}</span>
    </button>
  );
}
