/**
 * The one place a $ZEREBLAST contract address would live.
 *
 * Empty string = no token surface anywhere on the site: no ticker, no panel,
 * no chip, no link. Setting a verified mint here brings back the token module
 * under the hero and the footer link. Verify a new mint on-chain + DexScreener
 * before changing this.
 */
export const CA = "75gtCm69UJSN4QCe7Ayf4s5JZTKrpu6xg8vbPHQqpump"; // verified on-chain 2026-11-29 ~10:3x CT: Token-2022 ZEREBLAST/ZEREBLAST, 6 dec, 1B supply, mint+freeze+update authority revoked (replaces FLuBStU8…pump, delinked in the v3 rebrand)
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "";
