import { useState, useSyncExternalStore } from "react";
import { z } from "zod";

export const levels = ["all", "Beginner", "Intermediate", "Advanced"] as const;
export const positions = ["Undecided", "Point guard", "Shooting guard", "Small forward", "Power forward", "Center"] as const;
const schema = z.object({
  jersey: z.enum(["Blaze", "Ocean", "Royal", "Mint", "Heat", "Night"]).default("Blaze"),
  name: z.string().max(32),
  number: z.string().regex(/^\d{0,2}$/),
  position: z.enum(positions),
  level: z.enum(levels),
});
export type Profile = z.infer<typeof schema>;
export const defaults: Profile = { jersey: "Blaze", name: "", number: "", position: "Undecided", level: "all" };
const key = "hoopsdrive.profile";
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(key, update);
  };
}
function read() {
  try { return localStorage.getItem(key); } catch { return null; }
}
export function useProfile() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  try { return raw ? schema.parse(JSON.parse(raw)) : defaults; } catch { return defaults; }
}
export function saveProfile(profile: Profile) {
  localStorage.setItem(key, JSON.stringify(schema.parse(profile)));
  window.dispatchEvent(new Event(key));
}
export function usePreferredLevel() {
  const { level } = useProfile();
  const [override, setOverride] = useState<string>();
  return [override ?? level, setOverride] as const;
}
