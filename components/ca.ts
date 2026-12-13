/**
 * The one place a $ZEREBLAST contract address would live.
 *
 * Empty string = no token surface anywhere on the site: no ticker, no panel,
 * no chip, no link. Setting a verified mint here brings back the token module
 * under the hero and the footer link. Verify a new mint on-chain + DexScreener
 * before changing this.
 */
export const CA = "85hiUG71tny6AWXdjmJRdcT3ZRFKBNQ12XE49QTbpump"; // verified on-chain 2026-12-13 CT before wiring (Token-2022 Zereblast/ZEREBLAST, 1B, mint+freeze authority null)
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "";
