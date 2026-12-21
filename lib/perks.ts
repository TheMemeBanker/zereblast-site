/**
 * Every third wave the run pauses and you pick one of three upgrades.
 * They stack for the rest of the run, so no two runs play the same.
 * Shared by the game and the field manual.
 */
export type PerkId = "rapid" | "twin" | "pierce" | "magnet" | "heal" | "speed";
export type Perk = { id: PerkId; name: string; desc: string; max: number; color: string };
export const PERKS: Perk[] = [
  { id: "rapid", name: "RAPID FIRE", desc: "Shoot 15% faster", max: 3, color: "#ffd84a" },
  { id: "twin", name: "TWIN SHOT", desc: "Fire two bolts side by side", max: 1, color: "#2ee6d6" },
  { id: "pierce", name: "PIERCING", desc: "Bolts punch through one more block", max: 2, color: "#f3eadc" },
  { id: "magnet", name: "COIN MAGNET", desc: "Pull coins and power ups in from further away", max: 2, color: "#ff8a1f" },
  { id: "heal", name: "EXTRA LIFE", desc: "+1 life (up to 5)", max: 99, color: "#ff3b0f" },
  { id: "speed", name: "TURBO", desc: "Move 15% faster", max: 2, color: "#ff6a3d" },
];
