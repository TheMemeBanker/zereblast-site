"use client";

import { useState } from "react";
import { CA, PUMP_URL } from "./ca";
import { Bolt, Wordmark } from "./Brand";

/**
 * $ZEREBLAST on the page. One source: components/ca.ts.
 * CA set   -> address box (click to copy) + BUY ON PUMP.FUN.
 * CA empty -> renders nothing. The page does not mount the module at all without an address.
 */
export default function TokenPanel() {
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
  if (!CA) return null;
  return (
    <div id="token" className="card-ink" style={{ padding: "clamp(18px, 3vw, 32px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, alignItems: "center" }}>
      <div>
        <div className="eyebrow" style={{ color: "var(--violet-hi)" }}>THE TOKEN · SOLANA</div>
        <div style={{ marginTop: 12 }}><Wordmark text="$ZEREBLAST" height={40} /></div>
        <p style={{ margin: "14px 0 0", fontSize: 15, lineHeight: 1.55, color: "var(--bone-2)", maxWidth: 520 }}>
          The coin behind the cartridge. Holders and daily players share the $ZEREBRO rewards reserve at game launch. Only ever copy the address from this box, never from a wallet history or an explorer.
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="eyebrow" style={{ color: "var(--bone-2)" }}>CONTRACT ADDRESS</div>
        <button
          type="button"
          onClick={copy}
          className="hud"
          disabled={!CA}
          style={{ textAlign: "left", wordBreak: "break-all", padding: "14px 14px", border: "1px solid var(--signal-line)", background: CA ? "var(--void)" : "transparent", color: CA ? "var(--signal-hi)" : "var(--amber)", fontSize: CA ? 9 : 11, letterSpacing: ".12em", lineHeight: 1.8, cursor: CA ? "pointer" : "default", boxShadow: CA ? "4px 4px 0 var(--violet)" : "none" }}
          title={CA ? "Click to copy" : "Contract address drops soon"}
          aria-label={CA ? "Copy the contract address" : "Contract address drops soon"}
        >
          {CA || "CA DROPS SOON"}
        </button>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          {CA ? (
            <>
              <button type="button" onClick={copy} className="btn btn-sm" style={{ background: copied ? "var(--amber)" : "transparent", color: copied ? "var(--void)" : "var(--bone)" }}>
                {copied ? "COPIED" : "COPY CA"}
              </button>
              <a className="btn btn-sm btn-primary" href={PUMP_URL} target="_blank" rel="noopener noreferrer">
                <Bolt size={10} color="var(--void)" /> BUY ON PUMP.FUN
              </a>
            </>
          ) : (
            <span className="tag tag-yellow">STAY TUNED</span>
          )}
          <a href="#rewards" className="hud" style={{ fontSize: 8, letterSpacing: ".16em", color: "var(--bone-2)" }}>
            REWARDS RESERVE
          </a>
        </div>
      </div>
    </div>
  );
}

/** Compact "CA" chip: label + full address, click to copy. Renders nothing while the CA is empty. */
export function CaChip({ dark = false }: { dark?: boolean }) {
  const [copied, setCopied] = useState(false);
  if (!CA) return null;
  const copy = () => {
    try {
      void navigator.clipboard?.writeText(CA);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* selectable on screen */
    }
  };
  const fg = dark ? "var(--bone)" : "var(--bone)";
  return (
    <button type="button" onClick={copy} className="hud" title="Click to copy the contract address" aria-label="Copy the contract address" style={{ display: "inline-flex", alignItems: "stretch", maxWidth: "100%", border: `1px solid ${fg}`, background: "transparent", color: fg, cursor: "pointer", padding: 0, textAlign: "left" }}>
      <span style={{ display: "flex", alignItems: "center", padding: "8px 10px", background: copied ? "var(--amber)" : "var(--signal)", color: "var(--void)", fontSize: 8, letterSpacing: ".2em", borderRight: `1px solid ${fg}` }}>{copied ? "COPIED" : "CA"}</span>
      <span style={{ display: "flex", alignItems: "center", padding: "8px 10px", fontSize: 8, letterSpacing: ".1em", wordBreak: "break-all", lineHeight: 1.6 }}>{CA}</span>
    </button>
  );
}
