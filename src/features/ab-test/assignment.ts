import { ANON_ID_COOKIE, EXP_COOKIE, EXP_IN_COOKIE } from "./constants";

export function uuid() {
  return crypto.randomUUID();
}

export function fnv1a(input: string) {
  // Simple deterministic hash without bitwise ops (Biome-friendly).
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) % 2_147_483_647;
  }
  return hash;
}

export function assignVariant(stickyId: string): "A" | "B" {
  return fnv1a(stickyId) % 2 === 0 ? "A" : "B";
}

export function normalizePercent(input?: number | string, fallback = 100) {
  if (input === undefined || input === null || input === "") {
    return fallback;
  }
  const value = typeof input === "string" ? Number(input) : input;
  if (Number.isNaN(value)) {
    return fallback;
  }
  return Math.max(0, Math.min(100, value));
}

export function isInRollout(stickyId: string, percent: number) {
  return fnv1a(stickyId) % 100 < percent;
}

export function getRolloutPercent() {
  return normalizePercent(
    process.env.AB_DEMO_ROLLOUT ?? process.env.NEXT_PUBLIC_AB_DEMO_ROLLOUT,
    100
  );
}

export function getCookieNames() {
  return { ANON_ID_COOKIE, EXP_COOKIE, EXP_IN_COOKIE };
}
