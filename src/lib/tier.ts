export type KitTier = "lite" | "pro";

/**
 * This repository is the Lite extract. Pro screens are not in the tree.
 * Unset means Lite, which is what `npm run dev` shows here. `pro` only
 * changes navigation, and those routes are not part of this install.
 */
export function kitTier(): KitTier {
  return process.env.NEXT_PUBLIC_NAVELA_TIER === "pro" ? "pro" : "lite";
}
