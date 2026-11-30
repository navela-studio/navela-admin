import "server-only";

import { getIronSession, type SessionOptions } from "iron-session";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "./constants";
import { resolveSessionPassword } from "./secret";
import { getAuthAdapter } from "./store";
import type { PublicUser } from "./types";

type SessionData = { userId?: string };

export const sessionOptions: SessionOptions = {
  cookieName: SESSION_COOKIE,
  password: resolveSessionPassword(),
  ttl: 60 * 60 * 24 * 14,
  cookieOptions: {
    httpOnly: true,
    secure:
      process.env.NODE_ENV === "production" &&
      process.env.NAVELA_COOKIE_INSECURE !== "1",
    sameSite: "lax",
  },
};

async function ironSession() {
  // iron-session checks the seal clock with Date.now() before it reads the
  // cookie. Cache Components treat that as a prerender, so wait for the request.
  await connection();
  return getIronSession<SessionData>(await cookies(), sessionOptions);
}

export async function createSession(user: PublicUser) {
  const session = await ironSession();
  session.userId = user.id;
  await session.save();
}

export async function destroySession() {
  const session = await ironSession();
  session.destroy();
}

export async function readCurrentUser() {
  const session = await ironSession();
  if (!session.userId) return null;
  const user = await getAuthAdapter().findById(session.userId);
  if (!user) {
    session.destroy();
    return null;
  }
  return user;
}
