/**
 * The one place a $ZEREBLAST contract address would live.
 *
 * Empty string = no token surface anywhere on the site: no ticker, no panel,
 * no chip, no link. Setting a verified mint here brings back the token module
 * under the hero and the footer link. Verify a new mint on-chain + DexScreener
 * before changing this.
 */
export const CA = "HKYj4iwgXmevfXbJ3GxovqptXzFTXAVUkL84iqVipump"; // verified on-chain 2026-11-30 ~10:3x CT: Token-2022 ZEREBLAST/ZEREBLAST, 6 dec, 1B supply, mint+freeze+update authority revoked (replaces 75gtCm69…pump)
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "";
