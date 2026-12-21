"use client";

import { useEffect, useState } from "react";
import { DROP_EVENT, SCORE_EVENT, unlockedBetween, type DropResult, type RunResult } from "@/lib/progress";

type Toast = { id: number; title: string; body: string; color: string };
type Piece = { id: number; left: number; x: number; rot: number; d: number; delay: number; color: string };

const COLORS = ["#ff3b0f", "#ff8a1f", "#ffd84a", "#fff3c2", "#f3eadc", "#2ee6d6"];
let seq = 0;

/**
 * Heat toasts + spark shower. Listens for real events only (a finished
 * run, an opened crate) and announces what actually changed: level ups,
 * ladder unlocks, honors, contracts.
 */
export default function Toasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const push = (list: Omit<Toast, "id">[], party: boolean) => {
      if (!list.length) return;
      const added = list.slice(0, 4).map((t) => ({ ...t, id: ++seq }));
      setToasts((cur) => [...cur, ...added].slice(-5));
      for (const t of added) window.setTimeout(() => setToasts((cur) => cur.filter((x) => x.id !== t.id)), 5200);
      if (party && !reduced) {
        const batch = Array.from({ length: 70 }, () => ({
          id: ++seq,
          left: Math.random() * 100,
          x: (Math.random() - 0.5) * 240,
          rot: 360 + Math.random() * 720,
          d: 1.8 + Math.random() * 1.6,
          delay: Math.random() * 0.4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        }));
        setPieces((cur) => [...cur, ...batch]);
        window.setTimeout(() => setPieces((cur) => cur.filter((p) => !batch.includes(p))), 4200);
      }
    };

    const onRun = (e: Event) => {
      const r = (e as CustomEvent<RunResult>).detail;
      if (!r) return;
      const list: Omit<Toast, "id">[] = [];
      if (r.levelUp) list.push({ title: `LEVEL ${r.levelUp}`, body: `You're now ${r.progress.rank}.`, color: "var(--solar)" });
      if (r.levelUp) for (const u of unlockedBetween(r.levelFrom, r.levelUp)) list.push({ title: "ASCENT UNLOCK", body: `${u.name} is in your Armory.`, color: "var(--flare)" });
      for (const b of r.badgesUnlocked) list.push({ title: "MEDAL EARNED", body: b, color: "var(--magma)" });
      if (r.missionDay) list.push({ title: "FULL SWEEP", body: "All three ops cleared. +500 XP.", color: "var(--solar)" });
      else for (const m of r.missionsDone) list.push({ title: "OP CLEARED", body: `${m} · +300 XP`, color: "var(--coolant)" });
      push(list, !!r.levelUp || r.badgesUnlocked.length > 0 || r.missionDay);
    };
    const onDrop = (e: Event) => {
      const r = (e as CustomEvent<DropResult>).detail;
      if (!r) return;
      const list: Omit<Toast, "id">[] = [{ title: r.jackpot ? "JACKPOT" : "HEAT CACHE", body: `+${r.xp.toLocaleString("en-US")} XP`, color: r.jackpot ? "var(--magma)" : "var(--flare)" }];
      if (r.levelUp) {
        list.push({ title: `LEVEL ${r.levelUp}`, body: `You're now ${r.progress.rank}.`, color: "var(--solar)" });
        for (const u of unlockedBetween(r.levelFrom, r.levelUp)) list.push({ title: "ASCENT UNLOCK", body: `${u.name} is in your Armory.`, color: "var(--flare)" });
      }
      push(list, true);
    };
    window.addEventListener(SCORE_EVENT, onRun);
    window.addEventListener(DROP_EVENT, onDrop);
    return () => {
      window.removeEventListener(SCORE_EVENT, onRun);
      window.removeEventListener(DROP_EVENT, onDrop);
    };
  }, []);

  return (
    <>
      {pieces.length > 0 && (
        <div className="confetti" aria-hidden="true">
          {pieces.map((p) => (
            <i key={p.id} style={{ left: `${p.left}%`, background: p.color, ["--x" as string]: `${p.x}px`, ["--rot" as string]: `${p.rot}deg`, ["--d" as string]: `${p.d}s`, ["--delay" as string]: `${p.delay}s` }} />
          ))}
        </div>
      )}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <span className="tc" style={{ background: t.color }} aria-hidden="true" />
            <span className="tb">
              <span className="tt" style={{ display: "block" }}>{t.title}</span>
              <span className="td" style={{ display: "block" }}>{t.body}</span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
