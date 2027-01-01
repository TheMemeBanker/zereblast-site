"use client";

import { useState } from "react";
import { CA, PUMP_URL } from "./ca";
import { Arrow, Emblem, Wordmark } from "./Brand";

/**
 * $ZEREBLAST on the page. One source: components/ca.ts.
 * CA set   -> token card: address box (click to copy), COPY CA + BUY ON PUMP.FUN.
 * CA empty -> the same card with "$ZEREBLAST" as a placeholder in the address
 *             slot: nothing to copy, no buy link, no address anywhere.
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
  return (
    <div id="token" className="plate split" style={{ overflow: "hidden", scrollMarginTop: 110 }}>
      <div className="pad halftone" style={{ display: "flex", alignItems: "center", gap: 26, flexWrap: "wrap" }}>
        <Emblem size={150} />
        <div style={{ minWidth: 0, flex: "1 1 240px" }}>
          <div className="eyebrow">THE TOKEN · SOLANA</div>
          <div style={{ marginTop: 14 }}><Wordmark size={36} /></div>
          <p style={{ margin: "16px 0 0", lineHeight: 1.6, color: "var(--fg-2)", maxWidth: 460 }}>
            The coin behind the game. Holders and daily players share the $ZEREBRO reserve at game launch. Only ever copy the address from this card, never from a wallet history or an explorer.
          </p>
        </div>
      </div>
      <div className="pad plate-char" style={{ background: "var(--ink)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, borderLeft: "3px solid var(--ink)" }}>
        <div className="eyebrow">{CA ? "CONTRACT ADDRESS · TAP TO COPY" : "CONTRACT ADDRESS"}</div>
        {CA ? (
          <button
            type="button"
            onClick={copy}
            className="mono"
            style={{ textAlign: "left", wordBreak: "break-all", padding: "16px 18px", border: "3px solid var(--paper)", borderRadius: 12, background: copied ? "var(--yellow)" : "transparent", color: copied ? "var(--ink)" : "var(--paper)", fontWeight: 700, fontSize: 14, lineHeight: 1.6, cursor: "pointer", transition: "background .15s ease, color .15s ease" }}
            title="Click to copy"
            aria-label="Copy the contract address"
          >
            {CA}
          </button>
        ) : (
          <div
            className="display"
            style={{ padding: "16px 18px", border: "3px dashed rgba(255,244,222,.5)", borderRadius: 12, fontSize: "clamp(26px, 3.2vw, 38px)", color: "var(--pink)", textShadow: "0.05em 0.05em 0 var(--blue)", wordBreak: "break-word" }}
          >
            $ZEREBLAST
          </div>
        )}
        {CA && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
            <button type="button" onClick={copy} className="btn btn-sm btn-bone">{copied ? "COPIED" : "COPY CA"}</button>
            <a className="btn btn-sm btn-heat" href={PUMP_URL} target="_blank" rel="noopener noreferrer">BUY ON PUMP.FUN <Arrow size={14} /></a>
          </div>
        )}
      </div>
    </div>
  );
}

/** Compact "CA" chip: label + full address, click to copy. With no CA it shows the $ZEREBLAST placeholder. */
export function CaChip() {
  const { copied, copy } = useCopy();
  const shell: React.CSSProperties = { display: "inline-flex", alignItems: "stretch", maxWidth: "100%", border: "3px solid var(--ink)", borderRadius: 12, background: "var(--card)", color: "var(--ink)", padding: 0, textAlign: "left", overflow: "hidden", boxShadow: "3px 3px 0 var(--ink)" };
  const label: React.CSSProperties = { display: "flex", alignItems: "center", padding: "9px 12px", background: copied ? "var(--yellow)" : "var(--pink)", color: "var(--ink)", fontWeight: 700, fontSize: 12, letterSpacing: ".1em", borderRight: "3px solid var(--ink)" };
  if (!CA) {
    return (
      <span style={shell} aria-label="$ZEREBLAST">
        <span className="mono" style={label}>CA</span>
        <span className="display" style={{ display: "flex", alignItems: "center", padding: "8px 12px", fontSize: 15 }}>$ZEREBLAST</span>
      </span>
    );
  }
  return (
    <button type="button" onClick={copy} title="Click to copy the contract address" aria-label="Copy the contract address" style={{ ...shell, cursor: "pointer" }}>
      <span className="mono" style={label}>{copied ? "COPIED" : "CA"}</span>
      <span className="mono" style={{ display: "flex", alignItems: "center", padding: "9px 12px", fontWeight: 700, fontSize: 12, wordBreak: "break-all", lineHeight: 1.45 }}>{CA}</span>
    </button>
  );
}
