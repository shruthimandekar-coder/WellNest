import "server-only";

import { getIronSession, type SessionOptions } from "iron-session";
import { cookies } from "next/headers";
import { hasAdminConfig } from "@/lib/env";

export type AdminSession = {
  isAdmin: boolean;
};

function sessionOptions(): SessionOptions {
  const password = process.env.SESSION_SECRET;
  if (!password || password.length < 32) {
    throw new Error("SESSION_SECRET must contain at least 32 characters.");
  }

  return {
    cookieName: "wellnest_admin_session",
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

export async function getAdminSession() {
  return getIronSession<AdminSession>(await cookies(), sessionOptions());
}

export async function isAdminAuthenticated() {
  if (!hasAdminConfig()) {
    return false;
  }
  const session = await getAdminSession();
  return session.isAdmin === true;
}
