import { NextResponse } from "next/server";
import logo from "../../../logo-game.png";

export const runtime = "nodejs";

export function GET(request: Request) {
  // Some browsers/extensions always request /favicon.ico; redirect to our bundled PNG icon.
  return NextResponse.redirect(new URL(logo.src, request.url), 307);
}

