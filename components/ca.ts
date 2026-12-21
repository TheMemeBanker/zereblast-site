/**
 * The one place a $ZEREBLAST contract address would live.
 *
 * Empty string = no token surface anywhere on the site: no ticker, no panel,
 * no chip, no link. Setting a verified mint here brings back the token module
 * under the hero and the footer link. Verify a new mint on-chain + DexScreener
 * before changing this.
 */
export const CA = "7UrcXy19mf5Z1qHbod4dovaZV2XNV4HVC3GPsP4rpump"; // verified on-chain 2026-12-21 CT before wiring (Token-2022 zereblast/ZEREBLAST, 6 dec, 1B, mint+freeze+update authority null)
export const PUMP_URL = CA ? `https://pump.fun/coin/${CA}` : "";

/**
 * $ZEREBRO, the parent token: the buy spot on the home reserve section and
 * /reserve, plus the footer link. Verified on-chain 2026-12-21 before wiring:
 * SPL Token "zerebro"/ZEREBRO, 6 dec, ~1B supply, mint + freeze authority null,
 * Raydium SOL pair ~$2.0M liquidity, and the same mint the reserve wallet holds.
 */
export const ZEREBRO_CA = "8x5VqbHA8D7NkD52uNuS5nnt3PwA8pLD34ymskeSo2Wn";
export const ZEREBRO_BUY_URL = `https://jup.ag/swap/SOL-${ZEREBRO_CA}`;
export const ZEREBRO_CHART_URL = `https://dexscreener.com/solana/${ZEREBRO_CA}`;
