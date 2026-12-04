/**
 * The one place a $ZEREBLAST contract address would live.
 *
 * Empty string = no token surface anywhere on the site: no ticker, no panel,
 * no chip, no link. Setting a verified mint here brings back the token module
 * under the hero and the footer link. Verify a new mint on-chain + DexScreener
 * before changing this.
 */
export const CA = "2DXCji4w5LJmCGYEZQCU7QXQfRKwhy8t2seyA2wzpump"; // verified on-chain 2026-12-04 CT: Token-2022 ZEREBLAST/ZEREBLAST, 6 dec, 1B supply, mint+freeze+update authority revoked (replaces HKYj4iwg…pump)
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "";
