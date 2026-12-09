"use client";

import { useEffect, useState } from "react";
import { DROP_EVENT, SCORE_EVENT, unlockedBetween, type DropResult, type RunResult } from "@/lib/progress";
import { Check, Star } from "./Brand";

type Toast = { id: number; title: string; body: string; color: string };
type Piece = { id: number; left: number; x: number; rot: number; d: number; delay: number; color: string };

const COLORS = ["#ffc93c", "#ff3d7f", "#2ee6a8", "#38b6ff", "#7c4dff", "#ff5a36"];
let seq = 0;

/**
 * Achievement toasts + confetti. Listens for real events only (a finished run,
 * an opened chest) and announces what actually changed: level ups, pass
 * unlocks, trophies, quests.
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
      if (r.levelUp) list.push({ title: `LEVEL ${r.levelUp}!`, body: `You're now ${r.progress.rank}.`, color: "var(--grape)" });
      if (r.levelUp) for (const u of unlockedBetween(r.levelFrom, r.levelUp)) list.push({ title: "PASS UNLOCK", body: `${u.name} is in your Locker.`, color: "var(--sky)" });
      for (const b of r.badgesUnlocked) list.push({ title: "TROPHY EARNED", body: b, color: "var(--pink)" });
      if (r.missionDay) list.push({ title: "QUEST DAY", body: "All three quests cleared. +500 XP.", color: "var(--gold)" });
      else for (const m of r.missionsDone) list.push({ title: "QUEST CLEAR", body: `${m} · +300 XP`, color: "var(--mint)" });
      push(list, !!r.levelUp || r.badgesUnlocked.length > 0 || r.missionDay);
    };
    const onDrop = (e: Event) => {
      const r = (e as CustomEvent<DropResult>).detail;
      if (!r) return;
      const list: Omit<Toast, "id">[] = [{ title: r.jackpot ? "JACKPOT!" : "DAILY DROP", body: `+${r.xp.toLocaleString("en-US")} XP`, color: r.jackpot ? "var(--pink)" : "var(--gold)" }];
      if (r.levelUp) {
        list.push({ title: `LEVEL ${r.levelUp}!`, body: `You're now ${r.progress.rank}.`, color: "var(--grape)" });
        for (const u of unlockedBetween(r.levelFrom, r.levelUp)) list.push({ title: "PASS UNLOCK", body: `${u.name} is in your Locker.`, color: "var(--sky)" });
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
            <span style={{ display: "grid", placeItems: "center", width: 42, height: 42, borderRadius: 12, background: t.color, border: "3px solid var(--ink)", flex: "none" }}>
              {t.title.startsWith("QUEST") ? <Check size={22} /> : <Star size={24} color="#fff" />}
            </span>
            <span>
              <span className="display" style={{ display: "block", fontSize: 20 }}>{t.title}</span>
              <span style={{ fontWeight: 600, fontSize: 14, color: "var(--ink-2)" }}>{t.body}</span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
