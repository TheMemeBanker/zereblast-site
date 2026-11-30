/**
 * The one place a $ZEREBLAST contract address would live.
 *
 * Empty string = no token surface anywhere on the site: no ticker, no panel,
 * no chip, no link. Setting a verified mint here brings back the token module
 * under the hero and the footer link. Verify a new mint on-chain + DexScreener
 * before changing this.
 */
export const CA = ""; // cleared 2026-11-30 (operator: "Remove the CA on $ZEREBLAST. I am going to give you a new one"); 75gtCm69…pump retired
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "";
