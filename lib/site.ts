/** The v7 site map. One list drives the masthead, the mobile sheet, the home
 *  directory and the footer, so a route can never be in one and not the others.
 *  Routes are unchanged since v6; only the names on the pages changed. */
export type Sector = { href: string; n: string; label: string; title: string; blurb: string };

export const SECTORS: Sector[] = [
  { href: "/play/", n: "01", label: "PLAY", title: "THE ARCADE", blurb: "The game, your run log and your personal bests. One tap and you're in." },
  { href: "/daily/", n: "02", label: "DAILY", title: "DAILY DROP", blurb: "A free crate, three fresh dares and your streak. Reprinted at 00:00 UTC." },
  { href: "/ascent/", n: "03", label: "CLIMB", title: "THE CLIMB", blurb: "Sixteen levels, eight ranks and fifteen unlocks for Season 01." },
  { href: "/armory/", n: "04", label: "STASH", title: "YOUR STASH", blurb: "Your player card, your loadout and all thirteen badges." },
  { href: "/manual/", n: "05", label: "GUIDE", title: "HOW TO BLAST", blurb: "Controls, the villain roster, every upgrade and how scoring works." },
  { href: "/reserve/", n: "06", label: "RESERVE", title: "THE RESERVE", blurb: "The $ZEREBRO rewards reserve, read live from the chain, and the tokens." },
];

export const SEASON = "SEASON 01 · THE GLITCH WAR";
export const ISSUE = "ISSUE #07";

export function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  const p = pathname.endsWith("/") ? pathname : pathname + "/";
  return p === href;
}
