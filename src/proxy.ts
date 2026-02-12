import { type NextRequest, NextResponse } from "next/server";
import {
  assignVariant,
  getCookieNames,
  getRolloutPercent,
  isInRollout,
  uuid,
} from "@/features/ab-test/assignment";

export default function proxy(req: NextRequest) {
  const res = NextResponse.next();
  const { ANON_ID_COOKIE, EXP_COOKIE, EXP_IN_COOKIE } = getCookieNames();

  const anonId = req.cookies.get(ANON_ID_COOKIE)?.value ?? uuid();
  const existingVariant = req.cookies.get(EXP_COOKIE)?.value as
    | "A"
    | "B"
    | undefined;

  const rolloutPercent = getRolloutPercent();
  const inRollout = isInRollout(anonId, rolloutPercent);

  const assignedVariant = existingVariant ?? assignVariant(anonId);
  const variant = inRollout ? assignedVariant : "A";

  if (!req.cookies.get(ANON_ID_COOKIE)) {
    res.cookies.set(ANON_ID_COOKIE, anonId, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 180,
    });
  }

  if (!existingVariant) {
    res.cookies.set(EXP_COOKIE, variant, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 180,
    });
  }

  res.cookies.set(EXP_IN_COOKIE, inRollout ? "1" : "0", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  });

  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
