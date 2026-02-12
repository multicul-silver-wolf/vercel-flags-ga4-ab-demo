import { NextResponse } from "next/server";
import { createNewUserCookies, setAbCookies } from "@/features/ab-test/server";

export function GET() {
  const res = NextResponse.json({ ok: true, mode: "new" });
  setAbCookies(res, createNewUserCookies());
  return res;
}
