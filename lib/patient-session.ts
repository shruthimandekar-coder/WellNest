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

export function hasPatientSession(session: PatientSession) {
  return Boolean(session.userId && session.email);
}

export async function requirePatientSession() {
  const session = await getPatientSession();
  if (!hasPatientSession(session)) redirect("/portal/login");
  return session;
}
