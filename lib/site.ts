/** The v6 site map. One list drives the masthead, the mobile sheet, the home
 *  directory and the footer, so a route can never be in one and not the others. */
export type Sector = { href: string; n: string; label: string; title: string; blurb: string };

export const SECTORS: Sector[] = [
  { href: "/play/", n: "01", label: "PLAY", title: "LAUNCH BAY", blurb: "The game, your run log and your personal bests. One tap to ignite." },
  { href: "/daily/", n: "02", label: "DAILY", title: "DAILY HEAT", blurb: "A free heat cache, three fresh ops and your burn streak. Resets 00:00 UTC." },
  { href: "/ascent/", n: "03", label: "ASCENT", title: "THE ASCENT", blurb: "Sixteen levels, eight ranks and fifteen unlocks for Season 01." },
  { href: "/armory/", n: "04", label: "ARMORY", title: "THE ARMORY", blurb: "Your ID plate, your loadout and the thirteen medals." },
  { href: "/manual/", n: "05", label: "MANUAL", title: "FIELD MANUAL", blurb: "Controls, the enemy roster, every upgrade and how scoring works." },
  { href: "/reserve/", n: "06", label: "RESERVE", title: "THE RESERVE", blurb: "The $ZEREBRO rewards reserve, read live from the chain, and the token." },
];

export const SEASON = "SEASON 01 · THE GLITCH WAR";

export function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  const p = pathname.endsWith("/") ? pathname : pathname + "/";
  return p === href;
}
