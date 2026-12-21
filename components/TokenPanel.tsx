"use client";

import { useState } from "react";
import { CA, PUMP_URL } from "./ca";
import { Arrow, Emblem, Wordmark } from "./Brand";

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
    <div id="token" className="plate split" style={{ overflow: "hidden", scrollMarginTop: 110 }}>
      <div className="pad" style={{ display: "flex", alignItems: "center", gap: 26, flexWrap: "wrap" }}>
        <Emblem size={150} />
        <div style={{ minWidth: 0, flex: "1 1 240px" }}>
          <div className="eyebrow">THE TOKEN · SOLANA</div>
          <div style={{ marginTop: 14 }}><Wordmark size={34} /></div>
          <p style={{ margin: "16px 0 0", lineHeight: 1.6, color: "var(--fg-2)", maxWidth: 460 }}>
            The coin behind the game. Holders and daily players share the $ZEREBRO reserve at game launch. Only ever copy the address from this card, never from a wallet history or an explorer.
          </p>
        </div>
      </div>
      <div className="pad plate-char" style={{ background: "var(--char)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, borderLeft: "1px solid var(--line)" }}>
        <div className="eyebrow">CONTRACT ADDRESS · TAP TO COPY</div>
        <button
          type="button"
          onClick={copy}
          className="mono"
          style={{ textAlign: "left", wordBreak: "break-all", padding: "16px 18px", border: `1px solid ${copied ? "transparent" : "rgba(243,234,220,.22)"}`, background: copied ? "var(--heat)" : "transparent", color: copied ? "var(--char)" : "var(--bone)", fontWeight: 600, fontSize: 14, lineHeight: 1.6, cursor: "pointer", transition: "background .15s ease, color .15s ease" }}
          title="Click to copy"
          aria-label="Copy the contract address"
        >
          {CA}
        </button>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <button type="button" onClick={copy} className="btn btn-sm btn-bone">{copied ? "COPIED" : "COPY CA"}</button>
          <a className="btn btn-sm btn-heat" href={PUMP_URL} target="_blank" rel="noopener noreferrer">BUY ON PUMP.FUN <Arrow size={14} /></a>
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
    <button type="button" onClick={copy} title="Click to copy the contract address" aria-label="Copy the contract address" style={{ display: "inline-flex", alignItems: "stretch", maxWidth: "100%", border: "1px solid rgba(243,234,220,.22)", background: "rgba(12,8,7,.6)", color: "var(--bone)", cursor: "pointer", padding: 0, textAlign: "left", overflow: "hidden" }}>
      <span className="mono" style={{ display: "flex", alignItems: "center", padding: "9px 12px", background: copied ? "var(--solar)" : "var(--heat)", color: "var(--char)", fontWeight: 600, fontSize: 12, letterSpacing: ".12em" }}>{copied ? "COPIED" : "CA"}</span>
      <span className="mono" style={{ display: "flex", alignItems: "center", padding: "9px 12px", fontWeight: 500, fontSize: 12, wordBreak: "break-all", lineHeight: 1.45 }}>{CA}</span>
    </button>
  );
}
