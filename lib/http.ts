import { NextResponse } from "next/server";

export function requireSameOrigin(request: Request) {
  const originHeader = request.headers.get("origin");
  let allowed = false;
  try {
    if (originHeader) {
      const origin = new URL(originHeader);
      const requestUrl = new URL(request.url);
      const host = request.headers.get("host") || requestUrl.host;
      const forwardedProtocol = request.headers
        .get("x-forwarded-proto")
        ?.split(",")[0]
        .trim();
      const protocol = forwardedProtocol || requestUrl.protocol.slice(0, -1);
      allowed = origin.origin === new URL(`${protocol}://${host}`).origin;
    }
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
