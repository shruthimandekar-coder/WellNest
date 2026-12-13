import "server-only";

import { getIronSession, type SessionOptions } from "iron-session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type PatientSession = {
  userId: string;
  email: string;
  fullName: string;
  phone: string;
};

type AuthenticatedPatient = {
  id: string;
  email?: string | null;
  user_metadata?: Record<string, unknown>;
};

function sessionOptions(): SessionOptions {
  const password = process.env.SESSION_SECRET;
  if (!password || password.length < 32) {
    throw new Error("SESSION_SECRET must contain at least 32 characters.");
  }

  return {
    cookieName: "wellnest_patient_session",
    password,
    ttl: 60 * 60 * 8,
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    },
  };
}

export async function getPatientSession() {
  return getIronSession<PatientSession>(await cookies(), sessionOptions());
}

export async function establishPatientSession(user: AuthenticatedPatient) {
  if (!user.email) throw new Error("An authenticated patient must have an email address.");
  const session = await getPatientSession();
  session.userId = user.id;
  session.email = user.email;
  session.fullName = typeof user.user_metadata?.full_name === "string"
    ? user.user_metadata.full_name
    : "";
  session.phone = typeof user.user_metadata?.phone === "string"
    ? user.user_metadata.phone
    : "";
  await session.save();
}

export function hasPatientSession(session: PatientSession) {
  return Boolean(session.userId && session.email);
}

export async function requirePatientSession() {
  const session = await getPatientSession();
  if (!hasPatientSession(session)) redirect("/portal/login");
  return session;
}
