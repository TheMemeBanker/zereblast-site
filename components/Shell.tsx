"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Arrow, Bolt, Mark, Wordmark } from "./Brand";
import { Countdown } from "./Progression";
import { usePlay } from "./Play";
import { PUMP_URL, ZEREBRO_BUY_URL } from "./ca";
import { ISSUE, isActive, SEASON, SECTORS } from "@/lib/site";

/** UTC date, client-only so SSR and first paint agree. */
function UtcDate() {
  const [d, setD] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setD(new Date().toISOString().slice(0, 10));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="num-tab">{d ?? "----------"}</span>;
}

/**
 * The two token buttons, side by side at the top of every page.
 * $ZEREBRO buys on Jupiter. $ZEREBLAST links to pump.fun once a CA is set in
 * components/ca.ts; until then it shows the $ZEREBLAST placeholder and links nowhere.
 */
export function TokenButtons() {
  return (
    <div className="tokbtns" role="group" aria-label="Tokens">
      <a className="tokbtn tok-zerebro" href={ZEREBRO_BUY_URL} target="_blank" rel="noopener noreferrer" aria-label="Buy $ZEREBRO on Jupiter">
        <b>$ZEREBRO</b>
        <span>BUY ↗</span>
      </a>
      {PUMP_URL ? (
        <a className="tokbtn tok-zereblast" href={PUMP_URL} target="_blank" rel="noopener noreferrer" aria-label="Buy $ZEREBLAST on pump.fun">
          <b>$ZEREBLAST</b>
          <span>BUY ↗</span>
        </a>
      ) : (
        <span className="tokbtn tok-zereblast pending" aria-label="$ZEREBLAST">
          <b>$ZEREBLAST</b>
        </span>
      )}
    </div>
  );
}

export function StatusBar() {
  return (
    <div className="statusbar">
      <div className="wrap">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <span className="live" /> <span className="hot">{ISSUE}</span> <span className="sep hide-sm">/</span> <span className="hide-sm"><UtcDate /></span> <span className="sep hide-md">/</span> <span className="hide-md">{SEASON}</span>
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
          <a href="https://zerebro.org/" target="_blank" rel="noopener noreferrer" className="sb-link">ZEREBRO.ORG ↗</a>
          <span className="sep">/</span>
          <span className="hide-sm">NEXT PRINTING</span>
          <span className="hot"><Countdown /></span>
          <span className="hide-sm" style={{ color: "#a89db0" }}>UTC</span>
        </span>
      </div>
    </div>
  );
}

function MobileSheet({ onClose, pathname }: { onClose: () => void; pathname: string | null }) {
  const start = usePlay();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-label="Site menu">
      <div className="sheet-top">
        <Link href="/" className="brand-link" onClick={onClose} aria-label="ZEREBLAST home">
          <Mark size={38} />
          <Wordmark size={20} />
        </Link>
        <button type="button" className="menu-btn" style={{ display: "inline-flex" }} onClick={onClose} aria-label="Close menu">
          <span className="mono" style={{ fontWeight: 600, fontSize: 18 }}>✕</span>
        </button>
      </div>
      <nav aria-label="Sectors">
        <Link href="/" onClick={onClose} aria-current={pathname === "/" ? "page" : undefined}>
          <span className="t">HOME</span>
          <span className="d">00 · THE COVER</span>
        </Link>
        {SECTORS.map((s) => (
          <Link key={s.href} href={s.href} onClick={onClose} aria-current={isActive(pathname, s.href) ? "page" : undefined}>
            <span className="t">{s.label}</span>
            <span className="d">{s.n} · {s.title}</span>
          </Link>
        ))}
      </nav>
      <div style={{ padding: "0 clamp(16px, 4vw, 40px) 32px", display: "grid", gap: 10 }}>
        <button
          type="button"
          className="btn btn-heat btn-xl"
          onClick={() => {
            onClose();
            start();
          }}
        >
          <Bolt size={18} /> PRESS START
        </button>
        {PUMP_URL && (
          <a className="btn btn-line" href={PUMP_URL} target="_blank" rel="noopener noreferrer">
            $ZEREBLAST ON PUMP.FUN <Arrow size={14} />
          </a>
        )}
        <a className="btn btn-line" href="https://zerebro.org/" target="_blank" rel="noopener noreferrer">
          ZEREBRO.ORG <Arrow size={14} />
        </a>
      </div>
    </div>
  );
}

export function Masthead() {
  const pathname = usePathname();
  const start = usePlay();
  const [menu, setMenu] = useState(false);
  return (
    <>
      <header className="masthead">
        <div className="wrap">
          <Link href="/" className="brand-link" aria-label="ZEREBLAST home">
            <Mark size={48} />
            <Wordmark size={21} className="hide-sm" />
          </Link>
          <nav className="nav hide-nav" aria-label="Sectors">
            {SECTORS.map((s) => (
              <Link key={s.href} href={s.href} aria-current={isActive(pathname, s.href) ? "page" : undefined}>
                <span className="n">{s.n}</span>
                {s.label}
              </Link>
            ))}
          </nav>
          <div className="mast-right">
            <TokenButtons />
            <button type="button" className="btn btn-heat btn-sm hide-sm" onClick={start} style={{ height: 46 }}>
              <Bolt size={15} /> PLAY
            </button>
            <button type="button" className="menu-btn" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu}>
              <i />
            </button>
          </div>
        </div>
      </header>
      {menu && <MobileSheet onClose={() => setMenu(false)} pathname={pathname} />}
      {/* phones: a thumb-reach start button on every route */}
      <div className="fab show-sm" style={{ display: undefined }}>
        <button type="button" className="btn btn-heat btn-xl" style={{ width: "100%" }} onClick={start} aria-label="Play ZEREBLAST">
          <Bolt size={18} /> PRESS START <Arrow />
        </button>
      </div>
    </>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" className="brand-link" aria-label="ZEREBLAST home">
              <Mark size={58} tone="ink" />
              <Wordmark size={28} tone="ink" />
            </Link>
            <p style={{ margin: "20px 0 0", color: "var(--bone-2)", maxWidth: 380, lineHeight: 1.6 }}>
              A free pocket arcade from the Zerebro universe, printed fresh every day. Blast the glitch, knock out the Entity and climb Season 01. No account, no download, no wallet needed to play.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
              {PUMP_URL ? (
                <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="tag tag-heat">
                  $ZEREBLAST ↗
                </a>
              ) : (
                <span className="tag tag-heat">$ZEREBLAST</span>
              )}
              <span className="tag tag-ghost">{SEASON}</span>
            </div>
          </div>
          <div>
            <h4>PLAY</h4>
            <ul>
              <li><Link href="/play/">The arcade</Link></li>
              <li><Link href="/daily/">Daily drop</Link></li>
              <li><Link href="/manual/">How to blast</Link></li>
            </ul>
          </div>
          <div>
            <h4>PROGRESS</h4>
            <ul>
              <li><Link href="/ascent/">The climb</Link></li>
              <li><Link href="/armory/">Your stash</Link></li>
              <li><Link href="/reserve/">The reserve</Link></li>
            </ul>
          </div>
          <div>
            <h4>ELSEWHERE</h4>
            <ul>
              <li><a href={ZEREBRO_BUY_URL} target="_blank" rel="noopener noreferrer">Buy $ZEREBRO ↗</a></li>
              <li><a href="https://x.com/0xzerebro" target="_blank" rel="noopener noreferrer">@0xzerebro ↗</a></li>
              <li><a href="https://zerebro.org/" target="_blank" rel="noopener noreferrer">zerebro.org ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-giant" aria-hidden="true">ZEREBLAST</div>
        <div className="foot-base">
          <span>ZEREBLAST 2027 · {ISSUE} · Your records, XP and unlocks live in this browser only.</span>
          <span>Rewards are a plan, not a guarantee.</span>
        </div>
      </div>
    </footer>
  );
}
