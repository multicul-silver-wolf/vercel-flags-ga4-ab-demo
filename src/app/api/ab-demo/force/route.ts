import { NextResponse } from "next/server";
import {
  createForcedVariantCookies,
  setAbCookies,
} from "@/features/ab-test/server";

export function GET(request: Request) {
  const url = new URL(request.url);
  const variantParam = url.searchParams.get("variant") === "B" ? "B" : "A";
  const res = NextResponse.json({
    ok: true,
    mode: "force",
    variant: variantParam,
  });
  setAbCookies(res, createForcedVariantCookies(variantParam));
  return res;
}
