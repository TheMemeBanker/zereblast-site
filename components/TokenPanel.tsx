"use client";

import { useState } from "react";
import { CA, PUMP_URL } from "./ca";
import { Mark, Wordmark } from "./Brand";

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
    <div id="token" className="card" style={{ padding: "clamp(20px, 3vw, 32px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))", gap: 26, alignItems: "center", background: "linear-gradient(135deg, #fff, var(--sun-2))" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
        <div className="bob" style={{ ["--r" as string]: "-8deg" }}>
          <Mark size={112} />
        </div>
        <div>
          <div className="eyebrow">THE TOKEN · SOLANA</div>
          <div style={{ marginTop: 8 }}><Wordmark size={40} /></div>
          <p style={{ margin: "12px 0 0", lineHeight: 1.55, color: "var(--ink-2)", maxWidth: 460 }}>
            The coin behind the arcade. Holders and daily players share the $ZEREBRO rewards vault at game launch. Only ever copy the address from this card, never from a wallet history or an explorer.
          </p>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="eyebrow" style={{ color: "var(--ink-2)" }}>CONTRACT ADDRESS · TAP TO COPY</div>
        <button
          type="button"
          onClick={copy}
          style={{ textAlign: "left", wordBreak: "break-all", padding: "14px 16px", border: "3px solid var(--ink)", borderRadius: 16, background: copied ? "var(--mint)" : "var(--paper)", color: "var(--ink)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontWeight: 700, fontSize: 14, lineHeight: 1.5, cursor: "pointer", boxShadow: "0 5px 0 var(--ink)" }}
          title="Click to copy"
          aria-label="Copy the contract address"
        >
          {CA}
        </button>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          <button type="button" onClick={copy} className="btn btn-sm">{copied ? "COPIED!" : "COPY CA"}</button>
          <a className="btn btn-sm btn-pink" href={PUMP_URL} target="_blank" rel="noopener noreferrer">BUY ON PUMP.FUN</a>
          <a href="#vault" style={{ fontWeight: 700, fontSize: 14, color: "var(--grape)" }}>REWARDS VAULT ↓</a>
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
    <button type="button" onClick={copy} title="Click to copy the contract address" aria-label="Copy the contract address" style={{ display: "inline-flex", alignItems: "stretch", maxWidth: "100%", border: "3px solid var(--ink)", borderRadius: 14, background: "var(--paper)", color: "var(--ink)", cursor: "pointer", padding: 0, textAlign: "left", overflow: "hidden", boxShadow: "0 4px 0 var(--ink)" }}>
      <span style={{ display: "flex", alignItems: "center", padding: "8px 12px", background: copied ? "var(--mint)" : "var(--gold)", fontFamily: "var(--font-lilita)", fontSize: 15, borderRight: "3px solid var(--ink)" }}>{copied ? "COPIED" : "CA"}</span>
      <span style={{ display: "flex", alignItems: "center", padding: "8px 12px", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontWeight: 700, fontSize: 12, wordBreak: "break-all", lineHeight: 1.45 }}>{CA}</span>
    </button>
  );
}
