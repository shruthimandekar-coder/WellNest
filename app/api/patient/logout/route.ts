import { NextResponse } from "next/server";
import { getPatientSession } from "@/lib/patient-session";
import { requireSameOrigin } from "@/lib/http";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  const session = await getPatientSession();
  session.destroy();
  return NextResponse.json({ ok: true });
}
