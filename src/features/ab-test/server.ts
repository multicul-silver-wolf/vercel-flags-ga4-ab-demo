import type { NextResponse } from "next/server";
import {
  assignVariant,
  getRolloutPercent,
  isInRollout,
  uuid,
} from "./assignment";
import { ANON_ID_COOKIE, EXP_COOKIE, EXP_IN_COOKIE } from "./constants";

export function setAbCookies(
  res: NextResponse,
  input: { anonId: string; variant: "A" | "B"; inRollout: boolean }
) {
  const common = {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  };

  res.cookies.set(ANON_ID_COOKIE, input.anonId, common);
  res.cookies.set(EXP_COOKIE, input.variant, common);
  res.cookies.set(EXP_IN_COOKIE, input.inRollout ? "1" : "0", common);
}

export function createNewUserCookies() {
  const anonId = uuid();
  const rolloutPercent = getRolloutPercent();
  const inRollout = isInRollout(anonId, rolloutPercent);
  const assignedVariant = assignVariant(anonId);
  const variant = inRollout ? assignedVariant : "A";

  return { anonId, variant, inRollout };
}

export function createForcedVariantCookies(variant: "A" | "B") {
  const anonId = uuid();
  return { anonId, variant, inRollout: true };
}
