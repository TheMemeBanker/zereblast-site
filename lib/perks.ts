/**
 * Every third wave the run pauses and you pick one of three upgrades.
 * They stack for the rest of the run, so no two runs play the same.
 * Shared by the game and the field manual.
 */
export type PerkId = "rapid" | "twin" | "pierce" | "magnet" | "heal" | "speed";
export type Perk = { id: PerkId; name: string; desc: string; max: number; color: string };
export const PERKS: Perk[] = [
  { id: "rapid", name: "RAPID FIRE", desc: "Shoot 15% faster", max: 3, color: "#ffd331" },
  { id: "twin", name: "TWIN SHOT", desc: "Fire two bolts side by side", max: 1, color: "#00c2a8" },
  { id: "pierce", name: "PIERCING", desc: "Bolts punch through one more block", max: 2, color: "#fff4de" },
  { id: "magnet", name: "COIN MAGNET", desc: "Pull coins and power ups in from further away", max: 2, color: "#2b59ff" },
  { id: "heal", name: "EXTRA LIFE", desc: "+1 life (up to 5)", max: 99, color: "#ff3d8b" },
  { id: "speed", name: "TURBO", desc: "Move 15% faster", max: 2, color: "#ff4a3d" },
];
