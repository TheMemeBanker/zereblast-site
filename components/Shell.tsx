"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Arrow, Bolt, Mark, Wordmark } from "./Brand";
import { Countdown, LevelChip } from "./Progression";
import { usePlay } from "./Play";
import { CA, PUMP_URL, ZEREBRO_BUY_URL } from "./ca";
import { isActive, SEASON, SECTORS } from "@/lib/site";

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

export function StatusBar() {
  return (
    <div className="statusbar">
      <div className="wrap">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <span className="live" /> <span className="hot">LIVE</span> <span className="sep">/</span> <UtcDate /> <span className="sep hide-sm">/</span> <span className="hide-sm">{SEASON}</span>
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
          <span className="hide-sm">DAILY RESET</span>
          <span className="hot"><Countdown /></span>
          <span className="hide-sm" style={{ color: "var(--slag)" }}>UTC</span>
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
          <span className="d">00 · IGNITION</span>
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
          <Bolt size={18} color="var(--char)" /> IGNITE A RUN
        </button>
        {PUMP_URL && (
          <a className="btn btn-line" href={PUMP_URL} target="_blank" rel="noopener noreferrer">
            $ZEREBLAST ON PUMP.FUN <Arrow size={14} />
          </a>
        )}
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
            <Mark size={42} />
            <Wordmark size={21} className="hide-sm" />
          </Link>
          <nav className="nav hide-md" aria-label="Sectors">
            {SECTORS.map((s) => (
              <Link key={s.href} href={s.href} aria-current={isActive(pathname, s.href) ? "page" : undefined}>
                <span className="n">{s.n}</span>
                {s.label}
              </Link>
            ))}
          </nav>
          <div className="mast-right">
            {CA && (
              <Link href="/reserve/#token" className="tag tag-heat hide-sm" style={{ height: 44, padding: "0 12px", fontSize: 11 }} aria-label="$ZEREBLAST token">
                $ZEREBLAST
              </Link>
            )}
            <LevelChip />
            <button type="button" className="btn btn-heat btn-sm hide-sm" onClick={start} style={{ height: 44 }}>
              <Bolt size={15} color="var(--char)" /> IGNITE
            </button>
            <button type="button" className="menu-btn" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu}>
              <i />
            </button>
          </div>
        </div>
      </header>
      {menu && <MobileSheet onClose={() => setMenu(false)} pathname={pathname} />}
      {/* phones: a thumb-reach ignite button on every route */}
      <div className="fab show-sm" style={{ display: undefined }}>
        <button type="button" className="btn btn-heat btn-xl" style={{ width: "100%" }} onClick={start} aria-label="Play ZEREBLAST">
          <Bolt size={18} color="var(--char)" /> IGNITE A RUN <Arrow />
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
              <Mark size={52} />
              <Wordmark size={26} />
            </Link>
            <p style={{ margin: "20px 0 0", color: "var(--bone-2)", maxWidth: 380, lineHeight: 1.6 }}>
              A free pocket arcade from the Zerebro universe. Blast the glitch, bring down the Entity and climb Season 01. No account, no download, no wallet needed to play.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
              {PUMP_URL && (
                <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="tag tag-heat">
                  $ZEREBLAST ↗
                </a>
              )}
              <span className="tag tag-ghost">{SEASON}</span>
            </div>
          </div>
          <div>
            <h4>PLAY</h4>
            <ul>
              <li><Link href="/play/">Launch bay</Link></li>
              <li><Link href="/daily/">Daily heat</Link></li>
              <li><Link href="/manual/">Field manual</Link></li>
            </ul>
          </div>
          <div>
            <h4>PROGRESS</h4>
            <ul>
              <li><Link href="/ascent/">The ascent</Link></li>
              <li><Link href="/armory/">The armory</Link></li>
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
          <span>ZEREBLAST 2026 · Your records, XP and unlocks live in this browser only.</span>
          <span>Rewards are a plan, not a guarantee.</span>
        </div>
      </div>
    </footer>
  );
}
