"use client";

import { createContext, useCallback, useContext, useState } from "react";
import BlastGame from "./BlastGame";
import Toasts from "./Toasts";

/**
 * One game for the whole site. Every route can ignite it (masthead, hero
 * reactor, launch bay, CTAs) and the overlay, toasts and sparks live once,
 * in the root layout, so a run is never cut short by a navigation.
 */
const PlayCtx = createContext<() => void>(() => {});

export function usePlay() {
  return useContext(PlayCtx);
}

export function PlayProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const start = useCallback(() => setOpen(true), []);
  return (
    <PlayCtx.Provider value={start}>
      {children}
      <Toasts />
      <BlastGame open={open} onClose={() => setOpen(false)} />
    </PlayCtx.Provider>
  );
}

/** A button that opens the game. Server pages can drop it in anywhere. */
export function PlayButton({ className = "btn btn-heat", children, label = "Play ZEREBLAST", style }: { className?: string; children: React.ReactNode; label?: string; style?: React.CSSProperties }) {
  const start = usePlay();
  return (
    <button type="button" className={className} onClick={start} aria-label={label} style={style}>
      {children}
    </button>
  );
}
