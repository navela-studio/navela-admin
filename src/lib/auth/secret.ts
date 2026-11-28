export const DEV_SESSION_PASSWORD = "navela-admin-demo-session-key-change-me";

export function resolveSessionPassword(env: NodeJS.ProcessEnv = process.env) {
  const secret = env.AUTH_SECRET ?? "";
  if (secret.length >= 32) return secret;
  const building =
    env.NEXT_PHASE === "phase-production-build" || env.npm_lifecycle_event === "build";
  if (env.NODE_ENV === "production" && !building) {
    throw new Error("AUTH_SECRET must be at least 32 characters in production.");
  }
  return DEV_SESSION_PASSWORD;
}
