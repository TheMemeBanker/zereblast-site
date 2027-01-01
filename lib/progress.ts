/**
 * ZEREBLAST progression — the one place player records live.
 *
 * Everything is derived from a handful of localStorage keys written by
 * recordRun() when a run ends. Nothing here is faked: no run, no XP, no rank.
 * Records live in this browser only; the copy on the site says so.
 */

export const KEY_BEST = "zb.best";
export const KEY_DAYS = "zb.days";
export const KEY_PLAYS = "zb.plays";
export const KEY_XP = "zb.xp";
export const KEY_RUNS = "zb.runs";
export const KEY_TOTALS = "zb.totals";
export const KEY_MISSIONS = "zb.missions";
export const KEY_EQUIP = "zb.equip";
export const KEY_DROP = "zb.drop";
export const SCORE_EVENT = "zereblast:score";
export const DROP_EVENT = "zereblast:drop";
export const EQUIP_EVENT = "zereblast:equip";

export type Run = { d: string; score: number; wave: number; coins: number; bosses: number; combo?: number };
type Totals = { coins: number; bosses: number; bestWave: number; missionDays: number; bestCombo: number };
type MissionStore = { day: string; done: string[]; all: boolean };

export type Mission = { id: string; name: string; desc: string; test: (today: Run[]) => boolean; progress: (today: Run[]) => [number, number] };
export type MissionState = Mission & { done: boolean; cur: number; goal: number };
export type Badge = { id: string; name: string; desc: string; icon: string; test: (p: ProgressCore) => boolean };
export type BadgeState = Badge & { unlocked: boolean };

type ProgressCore = {
  best: number;
  plays: number;
  days: string[];
  streak: number;
  xp: number;
  totals: Totals;
  runs: Run[];
  today: string;
  runsToday: Run[];
};

export type Progress = ProgressCore & {
  equip: Equip;
  dropDay: string;
  dropXp: number;
  dropReady: boolean;
  level: number;
  rank: string;
  nextRank: string | null;
  levelFloor: number;
  levelNext: number;
  missions: MissionState[];
  missionsAll: boolean;
  badges: BadgeState[];
};

export type RunResult = {
  progress: Progress;
  isBest: boolean;
  xpGained: number;
  missionsDone: string[];
  missionDay: boolean;
  levelUp: number | null;
  levelFrom: number;
  badgesUnlocked: string[];
};

/* ----------------------------------------------------------- storage */

export function utcDay(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}
function readJSON<T>(k: string, fb: T): T {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : fb;
  } catch {
    return fb;
  }
}
function writeJSON(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* private mode: the game still plays, nothing persists */
  }
}
/** Consecutive UTC days played, ending today. */
export function streakOf(days: string[]): number {
  const set = new Set(days);
  let n = 0;
  const d = new Date();
  for (;;) {
    if (!set.has(utcDay(d))) break;
    n++;
    d.setUTCDate(d.getUTCDate() - 1);
  }
  return n;
}
export function pad(n: number, w = 6) {
  return String(Math.max(0, Math.floor(n))).padStart(w, "0");
}
export function msToUtcMidnight(now = new Date()): number {
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  return next - now.getTime();
}

/* ------------------------------------------------------------ levels */

const XP_K = 1500;
export function levelFor(xp: number) {
  return Math.floor(Math.sqrt(Math.max(0, xp) / XP_K)) + 1;
}
export function xpForLevel(level: number) {
  return XP_K * (level - 1) * (level - 1);
}
export const RANKS: [number, string][] = [
  [1, "ROOKIE"],
  [2, "CADET"],
  [3, "BLASTER"],
  [4, "GUNNER"],
  [5, "ACE"],
  [7, "VETERAN"],
  [9, "ENTITY HUNTER"],
  [12, "LEGEND"],
];
export function rankFor(level: number) {
  let r = RANKS[0][1];
  let next: string | null = null;
  for (let i = 0; i < RANKS.length; i++) {
    if (level >= RANKS[i][0]) r = RANKS[i][1];
    else {
      next = RANKS[i][1];
      break;
    }
  }
  return { rank: r, nextRank: next };
}

/* ---------------------------------------------------------- missions */

const MISSION_XP = 300;
const MISSION_DAY_XP = 500;

const bestOf = (today: Run[], f: (r: Run) => number) => today.reduce((m, r) => Math.max(m, f(r)), 0);

const POOL: Mission[] = [
  { id: "clockin", name: "CLOCK IN", desc: "Finish one run today", test: (t) => t.length >= 1, progress: (t) => [Math.min(1, t.length), 1] },
  { id: "five", name: "FIVE THOUSAND", desc: "Score 5,000 in a single run", test: (t) => bestOf(t, (r) => r.score) >= 5000, progress: (t) => [Math.min(5000, bestOf(t, (r) => r.score)), 5000] },
  { id: "wave4", name: "FOURTH WAVE", desc: "Reach wave 4 in a run", test: (t) => bestOf(t, (r) => r.wave) >= 4, progress: (t) => [Math.min(4, bestOf(t, (r) => r.wave)), 4] },
  { id: "coins", name: "COIN RUN", desc: "Grab 5 Z coins in a single run", test: (t) => bestOf(t, (r) => r.coins) >= 5, progress: (t) => [Math.min(5, bestOf(t, (r) => r.coins)), 5] },
  { id: "entity", name: "ENTITY DOWN", desc: "Take the Entity down once today", test: (t) => t.some((r) => r.bosses >= 1), progress: (t) => [t.some((r) => r.bosses >= 1) ? 1 : 0, 1] },
  { id: "three", name: "THREE RUNS", desc: "Finish three runs today", test: (t) => t.length >= 3, progress: (t) => [Math.min(3, t.length), 3] },
  { id: "combo", name: "COMBO 15", desc: "Chain a 15-kill combo in one run", test: (t) => bestOf(t, (r) => r.combo ?? 0) >= 15, progress: (t) => [Math.min(15, bestOf(t, (r) => r.combo ?? 0)), 15] },
  { id: "ten", name: "TEN THOUSAND", desc: "Score 10,000 in a single run", test: (t) => bestOf(t, (r) => r.score) >= 10000, progress: (t) => [Math.min(10000, bestOf(t, (r) => r.score)), 10000] },
];

/** The day's three missions: CLOCK IN plus two rotated deterministically by date. */
export function missionsFor(day: string): Mission[] {
  const n = Math.floor(Date.parse(day + "T00:00:00Z") / 86400000);
  const rest = POOL.slice(1);
  const a = rest[n % rest.length];
  const b = rest[(n * 7 + 3) % rest.length];
  const second = b.id === a.id ? rest[(n + 1) % rest.length] : b;
  return [POOL[0], a, second];
}

/* ------------------------------------------------------------ badges */

export const BADGES: Badge[] = [
  { id: "first", name: "FIRST BLAST", desc: "Finish your first run", icon: "run", test: (p) => p.plays >= 1 },
  { id: "5k", name: "5K CLUB", desc: "Score 5,000 in a run", icon: "score", test: (p) => p.best >= 5000 },
  { id: "10k", name: "10K CLUB", desc: "Score 10,000 in a run", icon: "score", test: (p) => p.best >= 10000 },
  { id: "25k", name: "25K CLUB", desc: "Score 25,000 in a run", icon: "score", test: (p) => p.best >= 25000 },
  { id: "wave4", name: "BREACH", desc: "Reach wave 4", icon: "wave", test: (p) => p.totals.bestWave >= 4 },
  { id: "wave8", name: "DEEP WAVE", desc: "Reach wave 8", icon: "wave", test: (p) => p.totals.bestWave >= 8 },
  { id: "entity", name: "ENTITY DOWN", desc: "Defeat the Entity", icon: "entity", test: (p) => p.totals.bosses >= 1 },
  { id: "hunter", name: "HUNTER", desc: "Defeat the Entity five times", icon: "entity", test: (p) => p.totals.bosses >= 5 },
  { id: "coins", name: "HOARD", desc: "Collect 50 Z coins all-time", icon: "coin", test: (p) => p.totals.coins >= 50 },
  { id: "streak3", name: "THREE DAYS", desc: "Play three days in a row", icon: "streak", test: (p) => p.streak >= 3 },
  { id: "streak7", name: "ONE WEEK", desc: "Play seven days in a row", icon: "streak", test: (p) => p.streak >= 7 },
  { id: "mission", name: "CLEAN SHEET", desc: "Do all three dares in a day", icon: "mission", test: (p) => p.totals.missionDays >= 1 },
  { id: "combo", name: "COMBO KING", desc: "Chain a 30-kill combo", icon: "combo", test: (p) => p.totals.bestCombo >= 30 },
];

/* ------------------------------------------------------------- read */

function core(): ProgressCore {
  const today = utcDay();
  const days = readJSON<string[]>(KEY_DAYS, []);
  const runs = readJSON<Run[]>(KEY_RUNS, []);
  const totals = { coins: 0, bosses: 0, bestWave: 0, missionDays: 0, bestCombo: 0, ...readJSON<Partial<Totals>>(KEY_TOTALS, {}) };
  return {
    best: readJSON<number>(KEY_BEST, 0),
    plays: readJSON<number>(KEY_PLAYS, 0),
    days,
    streak: streakOf(days),
    xp: readJSON<number>(KEY_XP, 0),
    totals,
    runs,
    today,
    runsToday: runs.filter((r) => r.d === today),
  };
}

function decorate(c: ProgressCore): Progress {
  const level = levelFor(c.xp);
  const { rank, nextRank } = rankFor(level);
  const store = readJSON<MissionStore>(KEY_MISSIONS, { day: "", done: [], all: false });
  const doneToday = store.day === c.today ? store.done : [];
  const missions = missionsFor(c.today).map((m) => {
    const [cur, goal] = m.progress(c.runsToday);
    return { ...m, done: doneToday.includes(m.id) || m.test(c.runsToday), cur, goal };
  });
  const drop = readJSON<{ day: string; xp: number }>(KEY_DROP, { day: "", xp: 0 });
  return {
    ...c,
    equip: readEquip(level),
    dropDay: drop.day,
    dropXp: drop.day === c.today ? drop.xp : 0,
    dropReady: drop.day !== c.today,
    level,
    rank,
    nextRank,
    levelFloor: xpForLevel(level),
    levelNext: xpForLevel(level + 1),
    missions,
    missionsAll: missions.every((m) => m.done),
    badges: BADGES.map((b) => ({ ...b, unlocked: b.test(c) })),
  };
}

export function readProgress(): Progress {
  return decorate(core());
}

/* ------------------------------------------------------------ write */

export function recordRun(run: { score: number; wave: number; coins: number; bosses: number; combo?: number }): RunResult {
  const before = readProgress();
  const today = utcDay();

  const isBest = run.score > before.best;
  const best = Math.max(before.best, run.score);
  const days = before.days.includes(today) ? before.days : [...before.days, today];
  const plays = before.plays + 1;
  const runs = [...before.runs, { d: today, ...run }].slice(-60);
  const totals: Totals = {
    coins: before.totals.coins + run.coins,
    bosses: before.totals.bosses + run.bosses,
    bestWave: Math.max(before.totals.bestWave, run.wave),
    missionDays: before.totals.missionDays,
    bestCombo: Math.max(before.totals.bestCombo, run.combo ?? 0),
  };
  let xp = before.xp + run.score;

  // missions: award once per id per day
  const prev = readJSON<MissionStore>(KEY_MISSIONS, { day: "", done: [], all: false });
  const store: MissionStore = prev.day === today ? prev : { day: today, done: [], all: false };
  const runsToday = runs.filter((r) => r.d === today);
  const missionsDone: string[] = [];
  for (const m of missionsFor(today)) {
    if (!store.done.includes(m.id) && m.test(runsToday)) {
      store.done.push(m.id);
      missionsDone.push(m.name);
      xp += MISSION_XP;
    }
  }
  let missionDay = false;
  if (!store.all && store.done.length >= 3) {
    store.all = true;
    missionDay = true;
    totals.missionDays += 1;
    xp += MISSION_DAY_XP;
  }

  writeJSON(KEY_BEST, best);
  writeJSON(KEY_DAYS, days.slice(-400));
  writeJSON(KEY_PLAYS, plays);
  writeJSON(KEY_RUNS, runs);
  writeJSON(KEY_TOTALS, totals);
  writeJSON(KEY_XP, xp);
  writeJSON(KEY_MISSIONS, store);

  const progress = readProgress();
  const levelUp = progress.level > before.level ? progress.level : null;
  const badgesUnlocked = progress.badges.filter((b) => b.unlocked && !before.badges.find((o) => o.id === b.id)?.unlocked).map((b) => b.name);
  const result: RunResult = { progress, isBest, xpGained: xp - before.xp, missionsDone, missionDay, levelUp, levelFrom: before.level, badgesUnlocked };
  try {
    window.dispatchEvent(new CustomEvent(SCORE_EVENT, { detail: result }));
  } catch {
    /* ignore */
  }
  return result;
}

/* ------------------------------------------------------- THE LADDER
 * Season 01 tiers (the old Blast Pass; ids unchanged) unlock by level (levels come from XP, XP from play). Every
 * reward is cosmetic and lives in this browser: blaster colours the game
 * really uses, titles and card frames the player card really shows.
 */

export type RewardKind = "blaster" | "title" | "frame";
export type Reward = { id: string; kind: RewardKind; name: string; level: number; color?: string };

export const DEFAULT_BLASTER: Reward = { id: "b-white", kind: "blaster", name: "STOCK PAPER", level: 1, color: "#fff4de" };
export const DEFAULT_FRAME: Reward = { id: "f-basic", kind: "frame", name: "BASIC", level: 1 };

export const PASS: Reward[] = [
  { id: "b-mint", kind: "blaster", name: "HOT PINK BLASTER", level: 2, color: "#ff3d8b" },
  { id: "t-sweeper", kind: "title", name: "GLITCH SWEEPER", level: 3 },
  { id: "b-pink", kind: "blaster", name: "TEAL BLASTER", level: 4, color: "#00c2a8" },
  { id: "t-magnet", kind: "title", name: "COIN MAGNET", level: 5 },
  { id: "b-sky", kind: "blaster", name: "RISO BLUE BLASTER", level: 6, color: "#2b59ff" },
  { id: "f-silver", kind: "frame", name: "SILVER FOIL FRAME", level: 7 },
  { id: "t-rider", kind: "title", name: "WAVE RIDER", level: 8 },
  { id: "b-gold", kind: "blaster", name: "HIGHLIGHTER BLASTER", level: 9, color: "#ffd331" },
  { id: "f-gold", kind: "frame", name: "GOLD FOIL FRAME", level: 10 },
  { id: "t-slayer", kind: "title", name: "ENTITY SLAYER", level: 11 },
  { id: "b-entity", kind: "blaster", name: "ENTITY BLASTER", level: 12, color: "#8ccc68" },
  { id: "f-holo", kind: "frame", name: "MISPRINT FRAME", level: 13 },
  { id: "t-royal", kind: "title", name: "FRONT PAGE", level: 14 },
  { id: "f-cosmic", kind: "frame", name: "COSMIC FRAME", level: 15 },
  { id: "b-prism", kind: "blaster", name: "PRISM BLASTER", level: 16, color: "prism" },
];
export const PASS_MAX = PASS[PASS.length - 1].level;

export type Equip = { blaster: string; title: string | null; frame: string };

export function rewardById(id: string | null | undefined): Reward | null {
  if (!id) return null;
  if (id === DEFAULT_BLASTER.id) return DEFAULT_BLASTER;
  if (id === DEFAULT_FRAME.id) return DEFAULT_FRAME;
  return PASS.find((r) => r.id === id) ?? null;
}

/** Equipped cosmetics, with anything not yet unlocked falling back to stock. */
function readEquip(level: number): Equip {
  const e = readJSON<Partial<Equip>>(KEY_EQUIP, {});
  const ok = (id: string | null | undefined, kind: RewardKind) => {
    const r = rewardById(id);
    return r && r.kind === kind && r.level <= level ? r.id : null;
  };
  return {
    blaster: ok(e.blaster, "blaster") ?? DEFAULT_BLASTER.id,
    title: ok(e.title, "title"),
    frame: ok(e.frame, "frame") ?? DEFAULT_FRAME.id,
  };
}

export function equip(kind: RewardKind, id: string | null) {
  const level = readProgress().level;
  const cur = readEquip(level);
  const r = rewardById(id);
  if (id !== null && (!r || r.kind !== kind || r.level > level)) return;
  const next: Equip = { ...cur, [kind]: id ?? (kind === "blaster" ? DEFAULT_BLASTER.id : kind === "frame" ? DEFAULT_FRAME.id : null) };
  writeJSON(KEY_EQUIP, next);
  try {
    window.dispatchEvent(new CustomEvent(EQUIP_EVENT));
  } catch {
    /* ignore */
  }
}

/** The colour the game paints your shots with ("prism" cycles). */
export function blasterColor(): string {
  const r = rewardById(readProgress().equip.blaster);
  return r?.color ?? "#ffffff";
}

/* ----------------------------------------------- the DAILY SUPPLY DROP
 * One crate per UTC day. Opening it adds bonus XP (150-450, 1 in 20 is a
 * 1,000 XP jackpot). It does not count as a day played: the streak is runs only.
 */

export type DropResult = { xp: number; jackpot: boolean; levelUp: number | null; levelFrom: number; progress: Progress };

export function openDailyDrop(): DropResult | null {
  const before = readProgress();
  if (!before.dropReady) return null;
  const jackpot = Math.random() < 0.05;
  const xpGain = jackpot ? 1000 : 150 + 50 * Math.floor(Math.random() * 7);
  writeJSON(KEY_DROP, { day: before.today, xp: xpGain });
  writeJSON(KEY_XP, before.xp + xpGain);
  const progress = readProgress();
  const levelUp = progress.level > before.level ? progress.level : null;
  const result: DropResult = { xp: xpGain, jackpot, levelUp, levelFrom: before.level, progress };
  try {
    window.dispatchEvent(new CustomEvent(DROP_EVENT, { detail: result }));
  } catch {
    /* ignore */
  }
  return result;
}

/** Pass rewards unlocked by moving from one level to another. */
export function unlockedBetween(from: number, to: number): Reward[] {
  return PASS.filter((r) => r.level > from && r.level <= to);
}
