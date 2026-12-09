/**
 * The one place a $ZEREBLAST contract address would live.
 *
 * Empty string = no token surface anywhere on the site: no ticker, no panel,
 * no chip, no link. Setting a verified mint here brings back the token module
 * under the hero and the footer link. Verify a new mint on-chain + DexScreener
 * before changing this.
 */
export const CA = ""; // 2026-12-09 CT: 2DXCji4w…pump unlinked pending a new mint (verify the next one on-chain before setting it here)
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "";
