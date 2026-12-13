/**
 * The one place a $ZEREBLAST contract address would live.
 *
 * Empty string = no token surface anywhere on the site: no ticker, no panel,
 * no chip, no link. Setting a verified mint here brings back the token module
 * under the hero and the footer link. Verify a new mint on-chain + DexScreener
 * before changing this.
 */
export const CA = ""; // 7Phqo8…pump unwired 2026-12-13 at operator request; new CA pending (verify on-chain before wiring)
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "";
