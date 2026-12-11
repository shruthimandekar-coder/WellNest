import { NextResponse } from "next/server";

export function requireSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  let allowed = false;
  try {
    allowed = Boolean(origin) && new URL(origin!).origin === new URL(request.url).origin;
  } catch {
    allowed = false;
  }
  if (!allowed) {
    return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  return null;
}

export function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}
