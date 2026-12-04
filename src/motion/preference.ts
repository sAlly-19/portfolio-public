export const MOTION_STORAGE_KEY = "cafe-motion";

/**
 * Explicit user preference wins; otherwise follow the system reduce-motion
 * setting. Invalid stored values are treated as "no preference".
 */
export function resolveMotionPreference(
  stored: string | null,
  systemReduced: boolean,
): boolean {
  if (stored === "on") return true;
  if (stored === "off") return false;
  return !systemReduced;
}
