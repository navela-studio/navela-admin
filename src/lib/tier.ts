export type KitTier = "lite" | "pro";

/**
 * This private repo ships both tiers. The Lite extract sets
 * NEXT_PUBLIC_NAVELA_TIER=lite and deletes `src/pro`, `src/components/pro`,
 * and the `(pro)` route group. Unset means Pro, so the full product is what
 * `npm run dev` shows here.
 */
export function kitTier(): KitTier {
  return process.env.NEXT_PUBLIC_NAVELA_TIER === "lite" ? "lite" : "pro";
}
