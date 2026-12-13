"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SIGIL_COLOR, SIGIL_H, SIGIL_ROWS, SIGIL_W } from "./sigil-data";
import { blasterColor, pad, recordRun, readProgress, type RunResult } from "@/lib/progress";
import { RunSummary } from "./Progression";
import { Wordmark } from "./Brand";

/**
 * ZEREBLAST — the game.
 *
 * A fixed-shooter on a low-resolution 2D canvas (pixel-perfect, nearest
 * neighbour upscaled). The player auto-fires upward at glitch blocks; Z coins
 * and POWER UP crates drop from kills. Three HP, endless waves that speed up
 * every 15 seconds, the Entity every fourth wave.
 *
 * Records go through lib/progress (localStorage only): best, days, runs, XP,
 * missions, badges. Nothing is faked.
 *
 * Controls: arrows / A D (move), P (pause), Esc (eject). Touch: drag.
 * Keys are matched on e.code against the game's own alphabet.
 */

// brand v5 (BLAST LEAGUE) palette; const names are legacy roles
const ORANGE = "#8a5cff"; // glitch blocks + lives: violet
const BLUE = "#ff3b2f"; // big blocks, warnings: signal red
const YELLOW = "#ffb000"; // coins, power, wave: amber
const CREAM = "#ffffff";
const MINT = "#c8ff00"; // combo: volt
const SKY = "#3ec7ff"; // ice
const MUTED = "#6b6a63";
const BG = "#08080a";
const FLOOR = "#1f1f24";
const LINE = "#c8ff00"; // the floor line

type Enemy = { x: number; y: number; s: number; vy: number; hp: number; max: number; color: string; seed: number; sway: number };
type Shot = { x: number; y: number; vx: number; vy: number; pierce?: number; hit?: number };
type Pop = { x: number; y: number; text: string; life: number; color: string };
type Drop = { x: number; y: number; vy: number; kind: "coin" | "power"; t: number };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string };
type Boss = { x: number; y: number; w: number; h: number; cell: number; hp: number; max: number; t: number; hit: number; dir: number; dropT: number };
type Phase = "title" | "play" | "perk" | "over";

/* ------------------------------------------------------------ perks
 * Every third wave the run pauses and you pick one of three upgrades.
 * They stack for the rest of the run, so no two runs play the same.
 */
type PerkId = "rapid" | "twin" | "pierce" | "magnet" | "heal" | "speed";
type Perk = { id: PerkId; name: string; desc: string; max: number; color: string };
const PERKS: Perk[] = [
  { id: "rapid", name: "RAPID FIRE", desc: "Shoot 15% faster", max: 3, color: "#ffb000" },
  { id: "twin", name: "TWIN SHOT", desc: "Fire two bolts side by side", max: 1, color: "#3ec7ff" },
  { id: "pierce", name: "PIERCING", desc: "Bolts punch through one more block", max: 2, color: "#ffffff" },
  { id: "magnet", name: "COIN MAGNET", desc: "Pull coins and power ups in from further away", max: 2, color: "#c8ff00" },
  { id: "heal", name: "EXTRA LIFE", desc: "+1 life (up to 5)", max: 99, color: "#ff3b2f" },
  { id: "speed", name: "TURBO", desc: "Move 15% faster", max: 2, color: "#8a5cff" },
];
// local playtest builds only (NEXT_PUBLIC_ZB_TEST=1): many lives, 4 s waves. Inlined as false in the real build.
const TEST = process.env.NEXT_PUBLIC_ZB_TEST === "1";
const comboMult = (c: number) => Math.min(4, 1 + Math.floor(c / 5) * 0.5);

type Game = {
  W: number; H: number; t: number;
  px: number; py: number; pw: number; ph: number;
  target: number | null; left: boolean; right: boolean;
  hp: number; score: number; coins: number; wave: number; waveT: number; banner: number;
  spawnT: number; fireT: number; power: number; powerDrop: number; shake: number; hurt: number;
  enemies: Enemy[]; shots: Shot[]; drops: Drop[]; parts: Particle[];
  stars: { x: number; y: number; z: number; c: string }[];
  boss: Boss | null; bossKills: number; bannerText: string;
  over: boolean; paused: boolean;
  combo: number; comboT: number; bestCombo: number; pops: Pop[];
  perks: Partial<Record<PerkId, number>>; perkPending: boolean;
};

/** Tiny WebAudio synth — square-wave blips, no assets. */
class Synth {
  ctx: AudioContext | null = null;
  muted = false;
  private get(): AudioContext | null {
    if (this.ctx) return this.ctx;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    } catch {
      return null;
    }
    return this.ctx;
  }
  resume() {
    const c = this.get();
    if (c && c.state === "suspended") void c.resume();
  }
  beep(freq: number, dur = 0.06, type: OscillatorType = "square", vol = 0.035, slide = 0) {
    if (this.muted) return;
    const c = this.get();
    if (!c) return;
    try {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, c.currentTime);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), c.currentTime + dur);
      g.gain.setValueAtTime(vol, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
      o.connect(g).connect(c.destination);
      o.start();
      o.stop(c.currentTime + dur + 0.02);
    } catch {
      /* audio is garnish */
    }
  }
}

const MOVE_KEYS = new Set(["ArrowLeft", "ArrowRight", "KeyA", "KeyD"]);

function makeGame(W: number, H: number): Game {
  const stars = Array.from({ length: 70 }, (_, i) => ({
    x: (i * 97 + 13) % W,
    y: (i * 53 + 7) % H,
    z: 0.3 + ((i * 7) % 10) / 12,
    c: [ORANGE, MINT, YELLOW, CREAM, SKY, MUTED][i % 6],
  }));
  return {
    W, H, t: 0,
    px: W / 2, py: H - 30, pw: 22, ph: 28,
    target: null, left: false, right: false,
    hp: TEST ? 40 : 3, score: 0, coins: 0, wave: 1, waveT: 0, banner: 1.6,
    spawnT: 0.8, fireT: 0, power: 0, powerDrop: 14, shake: 0, hurt: 0,
    enemies: [], shots: [], drops: [], parts: [], stars,
    boss: null, bossKills: 0, bannerText: "WAVE 1",
    over: false, paused: false,
    combo: 0, comboT: 0, bestCombo: 0, pops: [],
    perks: {}, perkPending: false,
  };
}

export default function BlastGame({ open, onClose }: { open: boolean; onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<Game | null>(null);
  const rafRef = useRef<number>(0);
  const synth = useRef<Synth | null>(null);
  const sprites = useRef<{ char?: HTMLImageElement; coin?: HTMLImageElement; power?: HTMLImageElement }>({});
  const fontRef = useRef<string>("monospace");
  const shotColor = useRef<string>("#ffffff");

  const [phase, setPhase] = useState<Phase>("title");
  const [choices, setChoices] = useState<(Perk & { lv: number | null })[]>([]);
  const [perkWave, setPerkWave] = useState(0);
  const [lastCombo, setLastCombo] = useState(0);
  const [lastPerks, setLastPerks] = useState<string[]>([]);
  const [shared, setShared] = useState(false);
  const [dims, setDims] = useState({ W: 320, H: 240, cssW: 640, cssH: 480 });
  const [best, setBest] = useState(0);
  const [streak, setStreak] = useState(0);
  const [plays, setPlays] = useState(0);
  const [last, setLast] = useState({ score: 0, coins: 0, wave: 1, bosses: 0 });
  const [result, setResult] = useState<RunResult | null>(null);
  const [muted, setMuted] = useState(false);
  const [paused, setPaused] = useState(false);

  // Fit the logical canvas to the viewport: portrait phones get a tall field.
  const measure = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const portrait = vh > vw;
    const W = portrait ? 240 : 320;
    const H = portrait ? 320 : 240;
    const maxW = Math.min(vw - 32, portrait ? 480 : 720);
    const maxH = vh - 170;
    let cssW = maxW;
    let cssH = (cssW * H) / W;
    if (cssH > maxH) {
      cssH = maxH;
      cssW = (cssH * W) / H;
    }
    setDims({ W, H, cssW: Math.floor(cssW), cssH: Math.floor(cssH) });
  }, []);

  useEffect(() => {
    if (!open) return;
    // first measure + record read on the next frame (external state → React state)
    const raf = requestAnimationFrame(() => {
      measure();
      const p = readProgress();
      setBest(p.best);
      setStreak(p.streak);
      setPlays(p.plays);
    });
    window.addEventListener("resize", measure);
    try {
      fontRef.current = getComputedStyle(document.documentElement).getPropertyValue("--font-press-start").trim() || "monospace";
    } catch {
      fontRef.current = "monospace";
    }
    for (const [k, src] of [["char", "/char-trimmed.png"], ["coin", "/coin-trimmed.png"], ["power", "/powerup-trimmed.png"]] as const) {
      const img = new Image();
      img.onload = () => {
        sprites.current[k] = img;
      };
      img.src = src;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      document.body.style.overflow = prev;
    };
  }, [open, measure]);

  const finish = useCallback((g: Game) => {
    g.over = true;
    const r = recordRun({ score: g.score, wave: g.wave, coins: g.coins, bosses: g.bossKills, combo: g.bestCombo });
    setLastCombo(g.bestCombo);
    setLastPerks(Object.entries(g.perks).map(([id, lv]) => {
      const pk = PERKS.find((x) => x.id === id);
      return pk ? (pk.max > 1 && lv && lv > 1 ? `${pk.name} x${lv}` : pk.name) : id;
    }));
    setBest(r.progress.best);
    setStreak(r.progress.streak);
    setPlays(r.progress.plays);
    setLast({ score: g.score, coins: g.coins, wave: g.wave, bosses: g.bossKills });
    setResult(r);
    setPhase("over");
    synth.current?.beep(220, 0.5, "sawtooth", 0.04, -180);
  }, []);

  // The loop. Runs only while phase === "play".
  useEffect(() => {
    if (!open || phase !== "play") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const g = gameRef.current ?? makeGame(dims.W, dims.H);
    gameRef.current = g;
    canvas.width = g.W;
    canvas.height = g.H;
    ctx.imageSmoothingEnabled = false;
    const font = (px: number) => `${px}px ${fontRef.current}`;
    const s = synth.current;

    let lastT = 0;
    const step = (now: number) => {
      rafRef.current = requestAnimationFrame(step);
      if (!lastT) lastT = now;
      let dt = (now - lastT) / 1000;
      lastT = now;
      if (dt > 0.05) dt = 0.05;
      if (g.paused || document.hidden) {
        draw();
        return;
      }
      g.t += dt;
      update(dt);
      draw();
      if (g.perkPending && !g.over) {
        g.perkPending = false;
        const pool = PERKS.filter((pk) => (g.perks[pk.id] ?? 0) < pk.max && !(pk.id === "heal" && g.hp >= 5));
        const pick: Perk[] = [];
        while (pick.length < 3 && pool.length) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
        if (pick.length) {
          g.left = g.right = false;
          g.target = null;
          s?.beep(784, 0.18, "square", 0.04, 400);
          setChoices(pick.map((pk) => ({ ...pk, lv: pk.id === "heal" ? null : (g.perks[pk.id] ?? 0) + 1 })));
          setPerkWave(g.wave);
          setPhase("perk");
        }
      }
    };

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const burst = (x: number, y: number, color: string, n = 10, speed = 70) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = rnd(speed * 0.3, speed);
        g.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(0.25, 0.6), max: 0.6, color });
      }
    };
    const hurt = () => {
      g.hp -= 1;
      g.hurt = 0.6;
      g.shake = 0.35;
      if (g.combo >= 5) g.pops.push({ x: g.px, y: g.py - 20, text: "COMBO LOST", life: 0.9, color: ORANGE });
      g.combo = 0;
      g.comboT = 0;
      try {
        navigator.vibrate?.(60);
      } catch {
        /* no haptics */
      }
      s?.beep(110, 0.25, "sawtooth", 0.05, -60);
      burst(g.px, g.py, ORANGE, 16, 90);
      if (g.hp <= 0) finish(g);
    };

    const update = (dt: number) => {
      const { W, H } = g;
      const speed = 170 * Math.pow(1.15, g.perks.speed ?? 0);
      let dx = 0;
      if (g.left) dx -= 1;
      if (g.right) dx += 1;
      if (g.target !== null) {
        const d = g.target - g.px;
        if (Math.abs(d) > 2) dx = Math.sign(d) * Math.min(1, Math.abs(d) / 24);
      }
      g.px = Math.max(g.pw / 2 + 2, Math.min(W - g.pw / 2 - 2, g.px + dx * speed * dt));

      // waves
      g.waveT += dt;
      if (g.waveT >= (TEST ? 4 : 15)) {
        g.waveT = 0;
        g.wave += 1;
        g.banner = 1.6;
        g.bannerText = `WAVE ${g.wave}`;
        s?.beep(660, 0.12, "square", 0.04, 300);
        if (g.wave % 3 === 0) g.perkPending = true;
        if (g.wave % 4 === 0 && !g.boss) {
          const cell = 2;
          const max = 14 + g.wave * 2;
          g.boss = { x: W / 2, y: -SIGIL_H * cell, w: SIGIL_W * cell, h: SIGIL_H * cell, cell, hp: max, max, t: 0, hit: 0, dir: 1, dropT: 2 };
          g.bannerText = "ENTITY DETECTED";
          g.banner = 2.2;
          s?.beep(90, 0.6, "sawtooth", 0.05, 60);
        }
      }
      // the Entity
      if (g.boss) {
        const b = g.boss;
        b.t += dt;
        b.hit = Math.max(0, b.hit - dt);
        const targetY = 34 + b.h / 2;
        if (b.y < targetY) b.y = Math.min(targetY, b.y + 28 * dt);
        b.x += b.dir * (26 + g.wave * 2) * dt;
        if (b.x > W - b.w / 2 - 4) b.dir = -1;
        if (b.x < b.w / 2 + 4) b.dir = 1;
        b.dropT -= dt;
        if (b.dropT <= 0 && b.y >= targetY) {
          b.dropT = Math.max(0.9, 2.4 - g.wave * 0.1);
          g.enemies.push({ x: b.x + rnd(-b.w / 3, b.w / 3), y: b.y + b.h / 2, s: 12, vy: 60 + g.wave * 6, hp: 1, max: 1, color: SIGIL_COLOR, seed: Math.random() * 1000, sway: 0 });
        }
        for (const sh of g.shots) {
          if (Math.abs(sh.x - b.x) < b.w / 2 && Math.abs(sh.y - b.y) < b.h / 2) {
            sh.y = -99;
            b.hp -= 1;
            b.hit = 0.08;
            burst(sh.x, sh.y + 4, SIGIL_COLOR, 3, 50);
            s?.beep(140, 0.04, "square", 0.02);
            if (b.hp <= 0) {
              g.bossKills += 1;
              const bossPts = Math.round(2500 * (1 + (g.wave - 1) * 0.25) * comboMult(g.combo));
              g.score += bossPts;
              g.pops.push({ x: b.x, y: b.y, text: `+${bossPts}`, life: 1.4, color: YELLOW });
              burst(b.x, b.y, SIGIL_COLOR, 60, 160);
              burst(b.x, b.y, CREAM, 20, 90);
              for (let i = 0; i < 4; i++) g.drops.push({ x: b.x + rnd(-24, 24), y: b.y + rnd(-10, 10), vy: 44, kind: "coin", t: 0 });
              g.bannerText = "ENTITY DOWN";
              g.banner = 2;
              g.shake = 0.5;
              g.boss = null;
              s?.beep(60, 0.9, "sawtooth", 0.06, 400);
              break;
            }
          }
        }
        if (g.boss && Math.abs(b.x - g.px) < (b.w + g.pw) / 2 - 4 && Math.abs(b.y - g.py) < (b.h + g.ph) / 2 - 4) hurt();
      }
      g.banner = Math.max(0, g.banner - dt);
      if (g.comboT > 0) {
        g.comboT -= dt;
        if (g.comboT <= 0) g.combo = 0;
      }
      for (const pp of g.pops) {
        pp.y -= 22 * dt;
        pp.life -= dt;
      }
      g.pops = g.pops.filter((pp) => pp.life > 0);
      g.power = Math.max(0, g.power - dt);
      g.shake = Math.max(0, g.shake - dt);
      g.hurt = Math.max(0, g.hurt - dt);

      // firing
      g.fireT -= dt;
      if (g.fireT <= 0) {
        g.fireT = (g.power > 0 ? 0.11 : 0.19) * Math.pow(0.85, g.perks.rapid ?? 0);
        const y = g.py - g.ph / 2;
        const pierce = g.perks.pierce ?? 0;
        if (g.perks.twin) {
          g.shots.push({ x: g.px - 3, y, vx: 0, vy: -260, pierce });
          g.shots.push({ x: g.px + 3, y, vx: 0, vy: -260, pierce });
        } else {
          g.shots.push({ x: g.px, y, vx: 0, vy: -260, pierce });
        }
        if (g.power > 0) {
          g.shots.push({ x: g.px - 5, y: y + 4, vx: -70, vy: -240 });
          g.shots.push({ x: g.px + 5, y: y + 4, vx: 70, vy: -240 });
        }
        s?.beep(g.power > 0 ? 1200 : 900, 0.035, "square", 0.012, -300);
      }

      // spawns
      g.spawnT -= dt;
      if (g.spawnT <= 0) {
        g.spawnT = Math.max(0.22, 0.95 - g.wave * 0.07) * rnd(0.7, 1.3) * (g.boss ? 2.2 : 1);
        const big = g.wave >= 2 && Math.random() < Math.min(0.3, 0.08 + g.wave * 0.03);
        const sz = big ? 22 : Math.round(rnd(11, 16));
        g.enemies.push({
          x: rnd(sz, W - sz), y: -sz, s: sz,
          vy: (big ? 26 : 42) + g.wave * 7 + rnd(0, 18),
          hp: big ? 3 : 1, max: big ? 3 : 1,
          color: big ? BLUE : [ORANGE, MINT, SKY, YELLOW][Math.floor(Math.random() * 4)],
          seed: Math.random() * 1000, sway: rnd(-18, 18),
        });
      }
      // guaranteed first power-up, then rare drops
      g.powerDrop -= dt;
      if (g.powerDrop <= 0) {
        g.powerDrop = rnd(22, 34);
        g.drops.push({ x: rnd(16, W - 16), y: -10, vy: 36, kind: "power", t: 0 });
      }

      // shots
      for (const sh of g.shots) {
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;
      }
      g.shots = g.shots.filter((sh) => sh.y > -6 && sh.x > -4 && sh.x < W + 4);

      // enemies
      for (const e of g.enemies) {
        e.y += e.vy * dt;
        e.x += Math.sin(g.t * 2 + e.seed) * e.sway * dt;
        e.x = Math.max(e.s / 2, Math.min(W - e.s / 2, e.x));
        for (const sh of g.shots) {
          if (sh.y < -50 || sh.hit === e.seed || e.y > H + 500) continue;
          if (Math.abs(sh.x - e.x) < e.s / 2 + 1 && Math.abs(sh.y - e.y) < e.s / 2 + 2) {
            if (sh.pierce && sh.pierce > 0) {
              sh.pierce -= 1;
              sh.hit = e.seed;
            } else {
              sh.y = -99;
            }
            e.hp -= 1;
            burst(sh.x, sh.y, e.color, 3, 40);
            if (e.hp <= 0) {
              e.y = H + 999;
              const pts = (e.max === 3 ? 350 : 100) * (1 + Math.floor((g.wave - 1) / 2) * 0.5);
              g.combo = g.comboT > 0 ? g.combo + 1 : 1;
              g.comboT = 1.8;
              g.bestCombo = Math.max(g.bestCombo, g.combo);
              const mult = comboMult(g.combo);
              const got = Math.round(pts * mult);
              g.score += got;
              g.pops.push({ x: e.x, y: e.y, text: `+${got}`, life: 0.7, color: mult > 1 ? YELLOW : CREAM });
              if (g.combo % 5 === 0) {
                g.pops.push({ x: W / 2, y: 46, text: `COMBO x${comboMult(g.combo)}`, life: 1.1, color: MINT });
                s?.beep(880 + Math.min(8, g.combo / 5) * 80, 0.09, "square", 0.035, 200);
              }
              burst(e.x, e.y - 0, e.color, e.max === 3 ? 18 : 9, e.max === 3 ? 110 : 70);
              s?.beep(e.max === 3 ? 180 : 320, 0.08, "square", 0.03, -120);
              const r = Math.random();
              if (r < 0.1) g.drops.push({ x: e.x, y: e.y, vy: 44, kind: "coin", t: 0 });
              else if (r < 0.125 && g.power <= 0) g.drops.push({ x: e.x, y: e.y, vy: 36, kind: "power", t: 0 });
            } else {
              s?.beep(500, 0.03, "square", 0.015);
            }
          }
        }
        if (e.y < H + 500 && Math.abs(e.x - g.px) < (e.s + g.pw) / 2 - 3 && Math.abs(e.y - g.py) < (e.s + g.ph) / 2 - 4) {
          e.y = H + 999;
          hurt();
        } else if (e.y > H + 500) {
          /* already dead */
        } else if (e.y - e.s / 2 > H) {
          e.y = H + 999;
          hurt();
        }
      }
      g.enemies = g.enemies.filter((e) => e.y < H + 500);
      g.shots = g.shots.filter((sh) => sh.y > -50);

      // drops
      for (const d of g.drops) {
        d.y += d.vy * dt;
        d.t += dt;
        const mag = g.perks.magnet ?? 0;
        if (mag && Math.abs(d.x - g.px) < 60 * mag && d.y > g.py - 90 * mag) {
          d.x += Math.sign(g.px - d.x) * Math.min(Math.abs(g.px - d.x), 90 * dt);
          d.y += 30 * dt;
        }
        if (Math.abs(d.x - g.px) < 14 + 6 * mag && Math.abs(d.y - g.py) < 18 + 6 * mag) {
          d.y = H + 999;
          if (d.kind === "coin") {
            g.coins += 1;
            g.score += 500;
            s?.beep(1046, 0.08, "square", 0.04, 500);
            burst(d.x, d.y, YELLOW, 10, 60);
          } else {
            g.power = 8;
            s?.beep(392, 0.3, "square", 0.04, 500);
            burst(d.x, d.y, YELLOW, 14, 80);
          }
        }
      }
      g.drops = g.drops.filter((d) => d.y < H + 12);

      // particles
      for (const p of g.parts) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 60 * dt;
        p.life -= dt;
      }
      g.parts = g.parts.filter((p) => p.life > 0);
    };

    const draw = () => {
      const { W, H } = g;
      ctx.save();
      if (g.shake > 0) ctx.translate(Math.round(rnd(-2, 2)), Math.round(rnd(-2, 2)));
      ctx.fillStyle = BG;
      ctx.fillRect(-4, -4, W + 8, H + 8);
      for (const st of g.stars) {
        const y = (st.y + g.t * 18 * st.z) % H;
        ctx.globalAlpha = 0.2 + st.z * 0.45;
        ctx.fillStyle = st.c;
        ctx.fillRect(Math.round(st.x), Math.round(y), 1, 1);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = LINE;
      ctx.fillRect(0, H - 10, W, 1);
      ctx.fillStyle = FLOOR;
      ctx.fillRect(0, H - 9, W, 9);

      for (const d of g.drops) {
        const img = d.kind === "coin" ? sprites.current.coin : sprites.current.power;
        const bob = Math.sin(d.t * 6) * 1.5;
        if (img) {
          const h = d.kind === "coin" ? 14 : 18;
          const w = Math.round((img.naturalWidth / img.naturalHeight) * h);
          ctx.drawImage(img, Math.round(d.x - w / 2), Math.round(d.y - h / 2 + bob), w, h);
        } else {
          ctx.fillStyle = d.kind === "coin" ? YELLOW : ORANGE;
          ctx.fillRect(Math.round(d.x - 5), Math.round(d.y - 5 + bob), 10, 10);
        }
      }

      for (const e of g.enemies) {
        const half = e.s / 2;
        const jx = Math.random() < 0.08 ? Math.round(rnd(-2, 2)) : 0;
        const x = Math.round(e.x - half + jx);
        const y = Math.round(e.y - half);
        ctx.fillStyle = e.color;
        ctx.globalAlpha = 0.18;
        ctx.fillRect(x - 2, y - 2, e.s + 4, e.s + 4);
        ctx.globalAlpha = 1;
        ctx.fillRect(x, y, e.s, e.s);
        ctx.fillStyle = BG;
        ctx.fillRect(x + 2, y + 2, e.s - 4, e.s - 4);
        ctx.fillStyle = e.color;
        const cell = Math.max(2, Math.floor((e.s - 6) / 3));
        for (let i = 0; i < 3; i++)
          for (let j = 0; j < 3; j++) {
            const on = ((Math.floor(e.seed * 97) + i * 3 + j + Math.floor(g.t * 6)) * 2654435761) % 7 < 3;
            if (on) ctx.fillRect(x + 3 + i * cell, y + 3 + j * cell, cell - 1, cell - 1);
          }
        if (e.max > 1) {
          for (let i = 0; i < e.hp; i++) {
            ctx.fillStyle = CREAM;
            ctx.fillRect(x + 1 + i * 4, y - 4, 3, 2);
          }
        }
      }

      if (g.boss) {
        const b = g.boss;
        const x0 = Math.round(b.x - b.w / 2);
        const y0 = Math.round(b.y - b.h / 2);
        const flick = b.hit > 0;
        ctx.fillStyle = flick ? CREAM : SIGIL_COLOR;
        for (let r = 0; r < SIGIL_H; r++) {
          const row = SIGIL_ROWS[r];
          const jx = !flick && Math.random() < 0.05 ? (Math.random() < 0.5 ? -1 : 1) : 0;
          for (let c = 0; c < SIGIL_W; c++) {
            if (row[c] === "#") ctx.fillRect(x0 + c * b.cell + jx, y0 + r * b.cell, b.cell, b.cell);
          }
        }
        ctx.fillStyle = FLOOR;
        ctx.fillRect(W / 2 - 30, 24, 60, 3);
        ctx.fillStyle = SIGIL_COLOR;
        ctx.fillRect(W / 2 - 30, 24, Math.round(60 * (b.hp / b.max)), 3);
      }

      const sc = shotColor.current;
      const shot = sc === "prism" ? `hsl(${Math.floor((g.t * 240) % 360)}, 100%, 66%)` : sc;
      for (const sh of g.shots) {
        ctx.fillStyle = g.power > 0 ? YELLOW : shot;
        ctx.fillRect(Math.round(sh.x) - 1, Math.round(sh.y) - 4, 2, 6);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(Math.round(sh.x) - 1, Math.round(sh.y) - 1, 2, 2);
      }

      const img = sprites.current.char;
      const flicker = g.hurt > 0 && Math.floor(g.t * 20) % 2 === 0;
      if (!flicker) {
        if (g.power > 0) {
          ctx.globalAlpha = 0.35 + 0.25 * Math.sin(g.t * 12);
          ctx.fillStyle = YELLOW;
          ctx.fillRect(Math.round(g.px - g.pw / 2 - 2), Math.round(g.py - g.ph / 2 - 2), g.pw + 4, g.ph + 4);
          ctx.globalAlpha = 1;
        }
        if (img) {
          ctx.drawImage(img, Math.round(g.px - g.pw / 2), Math.round(g.py - g.ph / 2), g.pw, g.ph);
        } else {
          ctx.fillStyle = ORANGE;
          ctx.fillRect(Math.round(g.px - g.pw / 2), Math.round(g.py - g.ph / 2), g.pw, g.ph);
        }
      }

      for (const p of g.parts) {
        ctx.globalAlpha = Math.max(0, p.life / p.max);
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2);
      }
      ctx.globalAlpha = 1;

      // HUD
      ctx.font = font(7);
      ctx.textBaseline = "top";
      ctx.fillStyle = CREAM;
      ctx.textAlign = "left";
      ctx.fillText(pad(g.score), 4, 4);
      for (let i = 0; i < Math.min(Math.max(3, g.hp), 5); i++) {
        ctx.fillStyle = i < g.hp ? ORANGE : FLOOR;
        ctx.fillRect(4 + i * 7, 14, 5, 3);
      }
      // combo meter
      if (g.combo >= 2) {
        const m = comboMult(g.combo);
        ctx.textAlign = "left";
        ctx.fillStyle = m > 1 ? MINT : CREAM;
        ctx.fillText(`${g.combo} COMBO${m > 1 ? ` x${m}` : ""}`, 4, 22);
        ctx.fillStyle = FLOOR;
        ctx.fillRect(4, 31, 40, 2);
        ctx.fillStyle = m > 1 ? MINT : CREAM;
        ctx.fillRect(4, 31, Math.round(40 * Math.max(0, g.comboT / 1.8)), 2);
      }
      // perks held
      const held = PERKS.filter((pk) => (g.perks[pk.id] ?? 0) > 0 && pk.id !== "heal");
      held.forEach((pk, i) => {
        ctx.fillStyle = pk.color;
        ctx.fillRect(4 + i * 8, H - 7, 6, 4);
      });
      // score pops
      ctx.font = font(6);
      ctx.textAlign = "center";
      for (const pp of g.pops) {
        ctx.globalAlpha = Math.min(1, pp.life * 2.5);
        ctx.fillStyle = pp.color;
        ctx.fillText(pp.text, Math.round(pp.x), Math.round(pp.y));
      }
      ctx.globalAlpha = 1;
      ctx.font = font(7);
      ctx.textAlign = "right";
      ctx.fillStyle = YELLOW;
      ctx.fillText(`W${g.wave}`, W - 4, 4);
      ctx.fillText(`Z${g.coins}`, W - 4, 14);
      if (g.power > 0) {
        ctx.fillStyle = YELLOW;
        ctx.fillRect(W / 2 - 20, 5, Math.round(40 * (g.power / 8)), 2);
      }
      if (g.banner > 0 && !g.over) {
        ctx.textAlign = "center";
        ctx.globalAlpha = Math.min(1, g.banner * 2);
        ctx.fillStyle = g.bannerText.startsWith("ENTITY") ? SIGIL_COLOR : BLUE;
        ctx.font = font(10);
        ctx.fillText(g.bannerText, W / 2, H / 2 - 20);
        ctx.globalAlpha = 1;
      }
      if (g.paused) {
        ctx.fillStyle = "rgba(8,8,10,0.76)";
        ctx.fillRect(0, 0, W, H);
        ctx.textAlign = "center";
        ctx.fillStyle = YELLOW;
        ctx.font = font(10);
        ctx.fillText("PAUSED", W / 2, H / 2 - 6);
      }
      if (g.hurt > 0.45) {
        ctx.fillStyle = "rgba(255,59,47,0.2)";
        ctx.fillRect(0, 0, W, H);
      }
      ctx.restore();
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [open, phase, dims.W, dims.H, finish]);

  const start = useCallback(() => {
    synth.current ??= new Synth();
    synth.current.muted = muted;
    synth.current.resume();
    gameRef.current = makeGame(dims.W, dims.H);
    try {
      shotColor.current = blasterColor();
    } catch {
      shotColor.current = "#ffffff";
    }
    setPaused(false);
    setResult(null);
    setChoices([]);
    setShared(false);
    setPhase("play");
    synth.current.beep(523, 0.08, "square", 0.04, 300);
  }, [dims.W, dims.H, muted]);

  const choosePerk = useCallback((id: PerkId) => {
    const g = gameRef.current;
    if (!g) return;
    const pk = PERKS.find((x) => x.id === id);
    if (id === "heal") g.hp = Math.min(5, g.hp + 1);
    else g.perks[id] = (g.perks[id] ?? 0) + 1;
    g.bannerText = pk?.name ?? "UPGRADE";
    g.banner = 1.2;
    synth.current?.beep(1046, 0.14, "square", 0.04, 500);
    setChoices([]);
    setPhase("play");
  }, []);

  const share = useCallback(() => {
    const text = `I scored ${last.score.toLocaleString("en-US")} in the ZEREBLAST league (wave ${last.wave}${lastCombo >= 5 ? `, ${lastCombo}-kill combo` : ""}). Beat me:`;
    try {
      window.open(`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent("https://zereblast.org")}`, "_blank", "noopener,noreferrer");
      setShared(true);
    } catch {
      /* popup blocked: nothing else to do */
    }
  }, [last.score, last.wave, lastCombo]);

  const close = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    gameRef.current = null;
    setPhase("title");
    setPaused(false);
    onClose();
  }, [onClose]);

  // Keyboard: only our alphabet, matched on e.code.
  useEffect(() => {
    if (!open) return;
    const down = (e: KeyboardEvent) => {
      if (e.code === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      const g = gameRef.current;
      if (phase === "play" && g) {
        if (MOVE_KEYS.has(e.code)) {
          e.preventDefault();
          if (e.code === "ArrowLeft" || e.code === "KeyA") g.left = true;
          else g.right = true;
          g.target = null;
        } else if (e.code === "KeyP") {
          e.preventDefault();
          g.paused = !g.paused;
          setPaused(g.paused);
        }
      } else if (phase === "perk") {
        const idx = ["Digit1", "Digit2", "Digit3", "Numpad1", "Numpad2", "Numpad3"].indexOf(e.code) % 3;
        if (idx >= 0 && choices[idx]) {
          e.preventDefault();
          choosePerk(choices[idx].id);
        }
      } else if ((phase === "title" || phase === "over") && (e.code === "Enter" || e.code === "Space")) {
        e.preventDefault();
        start();
      }
    };
    const up = (e: KeyboardEvent) => {
      const g = gameRef.current;
      if (!g || !MOVE_KEYS.has(e.code)) return;
      if (e.code === "ArrowLeft" || e.code === "KeyA") g.left = false;
      else g.right = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [open, phase, start, close, choices, choosePerk]);

  const pointerTo = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current;
    const c = canvasRef.current;
    if (!g || !c) return;
    const r = c.getBoundingClientRect();
    g.target = ((e.clientX - r.left) / r.width) * g.W;
    g.left = g.right = false;
  };
  const pointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    (e.currentTarget as HTMLCanvasElement).setPointerCapture?.(e.pointerId);
    pointerTo(e);
  };
  const pointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    pointerTo(e);
  };

  const toggleMute = () => {
    setMuted((m) => {
      if (synth.current) synth.current.muted = !m;
      return !m;
    });
  };

  if (!open) return null;

  const ui: React.CSSProperties = { fontFamily: "var(--font-jetbrains)", fontWeight: 700, letterSpacing: ".06em" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-3" style={{ background: "rgba(10,10,11,0.92)", backdropFilter: "blur(4px)" }} role="dialog" aria-label="ZEREBLAST game" aria-modal="true">
      <div className="relative flex flex-col items-center gap-4" style={{ width: dims.cssW }}>
        {/* top bar */}
        <div className="w-full flex items-center justify-between gap-3">
          <Wordmark size={22} tone="dark" />
          <div className="flex items-center gap-2">
            <button onClick={toggleMute} className={`btn btn-sm ${muted ? "btn-white" : "btn-volt"}`} style={{ fontSize: 12, padding: "9px 12px" }} aria-label={muted ? "Unmute" : "Mute"}>
              {muted ? "SOUND OFF" : "SOUND ON"}
            </button>
            <button onClick={close} className="btn btn-sm btn-signal" style={{ fontSize: 12, padding: "9px 12px" }} aria-label="Quit and close">
              QUIT
            </button>
          </div>
        </div>

        {/* screen */}
        <div className="screen screen-ticks relative overflow-hidden" style={{ width: dims.cssW, height: dims.cssH }}>
          <canvas
            ref={canvasRef}
            width={dims.W}
            height={dims.H}
            onPointerDown={pointerDown}
            onPointerMove={pointerMove}
            className="block touch-none select-none"
            style={{ width: dims.cssW, height: dims.cssH, imageRendering: "pixelated" }}
          />

          {phase !== "play" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-4" style={{ background: "radial-gradient(circle at 50% 40%, rgba(200,255,0,.12), rgba(8,8,10,.94) 70%)", color: "#fff", fontFamily: "var(--font-inter-tight)", fontWeight: 600 }}>
              {phase === "perk" ? (
                <>
                  <div className="display" style={{ fontSize: dims.cssW < 400 ? 34 : 46, color: "var(--volt)" }}>UPGRADE</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,.8)" }}>Wave {perkWave} reached. Pick one, it stacks for the rest of the run.</div>
                  <div style={{ display: "flex", flexDirection: dims.cssW < 520 ? "column" : "row", gap: 10, width: "100%", maxWidth: 620, justifyContent: "center" }}>
                    {choices.map((pk, i) => {
                      const lv = pk.lv;
                      return (
                        <button
                          key={pk.id}
                          type="button"
                          onClick={() => choosePerk(pk.id)}
                          className="panel"
                          style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: dims.cssW < 520 ? "row" : "column", alignItems: "center", gap: dims.cssW < 520 ? 10 : 6, padding: dims.cssW < 520 ? "8px 12px" : "14px 10px", cursor: "pointer", color: "var(--jet)", textAlign: dims.cssW < 520 ? "left" : "center" }}
                        >
                          <span className="mono" style={{ display: "grid", placeItems: "center", flex: "none", width: 34, height: 34, background: pk.color, border: "1px solid var(--jet)", fontWeight: 700, fontSize: 16, color: "var(--jet)" }}>{i + 1}</span>
                          <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <span className="display" style={{ fontSize: 19 }}>{pk.name}{lv && pk.max > 1 ? ` ${lv}` : ""}</span>
                            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-2)", lineHeight: 1.3 }}>{pk.desc}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mono" style={{ fontSize: 11, letterSpacing: ".12em", color: "rgba(255,255,255,.55)" }}>TAP A CARD OR PRESS 1 · 2 · 3</div>
                </>
              ) : phase === "title" ? (
                <>
                  <Wordmark size={dims.cssW < 400 ? 34 : 46} tone="dark" />
                  <div style={{ fontSize: dims.cssW < 400 ? 13 : 15, lineHeight: 1.5, maxWidth: 380, color: "rgba(255,255,255,.85)" }}>
                    Glitch blocks are breaching the field. Chain kills for combo multipliers, pick an upgrade every 3rd wave, keep your lives. Every 4th wave the Entity shows up.
                  </div>
                  <button onClick={start} className="btn btn-volt btn-shine pulse" style={{ fontSize: 18, padding: "16px 30px" }}>
                    PLAY
                  </button>
                  <div className="mono" style={{ fontSize: 11, letterSpacing: ".1em", color: "rgba(255,255,255,.6)" }}>
                    ARROWS / A D TO MOVE · AUTO-FIRE · P PAUSE · TOUCH: DRAG
                  </div>
                </>
              ) : (
                <>
                  <div className="mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".2em", color: "var(--signal)" }}>FINAL WHISTLE</div>
                  <div className="display" style={{ fontSize: dims.cssW < 400 ? 40 : 54, color: "#fff" }}>GAME OVER</div>
                  <div className="display num-tab" style={{ fontSize: dims.cssW < 400 ? 34 : 44, color: "var(--volt)" }}>{last.score.toLocaleString("en-US")}</div>
                  <div className={`tag ${result?.isBest ? "tag-volt" : "tag-ghost"}`}>
                    {result?.isBest ? "NEW HIGH SCORE" : `HIGH SCORE ${best.toLocaleString("en-US")}`}
                  </div>
                  <div className="mono" style={{ fontSize: 12, letterSpacing: ".06em", color: "rgba(255,255,255,.75)" }}>
                    WAVE {last.wave} · {last.coins} Z COIN{last.coins === 1 ? "" : "S"}{last.bosses ? ` · ${last.bosses} ENTIT${last.bosses === 1 ? "Y" : "IES"} DOWN` : ""}
                  </div>
                  {(lastCombo >= 2 || lastPerks.length > 0) && (
                    <div className="mono" style={{ fontSize: 11, letterSpacing: ".04em", color: "rgba(255,255,255,.7)", maxWidth: 420 }}>
                      {lastCombo >= 2 ? `BEST COMBO ${lastCombo} (x${comboMult(lastCombo)})` : ""}
                      {lastCombo >= 2 && lastPerks.length ? " · " : ""}
                      {lastPerks.length ? lastPerks.join(", ") : ""}
                    </div>
                  )}
                  {result && <RunSummary r={result} />}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
                    <button onClick={start} className="btn btn-volt btn-shine" style={{ fontSize: 16, padding: "14px 24px" }}>
                      RUN IT BACK
                    </button>
                    <button onClick={share} className="btn btn-white" style={{ fontSize: 14, padding: "14px 18px" }}>
                      {shared ? "SHARED" : "SHARE SCORE"}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* bottom strip: honest local records */}
        <div className="w-full flex items-center justify-between" style={{ ...ui, fontSize: 13, color: "rgba(255,255,255,.85)" }}>
          <span>HI <span style={{ color: MINT }}>{pad(best)}</span></span>
          <span>STREAK <span style={{ color: BLUE }}>{streak}</span> · RUNS <span style={{ color: SKY }}>{plays}</span></span>
        </div>
        <div className="w-full text-center" style={{ ...ui, fontSize: 11, fontWeight: 500, color: "rgba(255,255,255,.5)" }}>
          Records live in this browser only. {paused ? "Paused. " : ""}Esc quits.
        </div>
      </div>
    </div>
  );
}
