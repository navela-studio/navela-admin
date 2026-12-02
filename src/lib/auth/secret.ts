export const DEV_SESSION_PASSWORD = "navela-admin-demo-session-key-change-me";

export const AUTH_SECRET_ERROR = "AUTH_SECRET must be at least 32 characters in production.";

function isBuilding(env: NodeJS.ProcessEnv) {
  return env.NEXT_PHASE === "phase-production-build" || env.npm_lifecycle_event === "build";
}

export function resolveSessionPassword(env: NodeJS.ProcessEnv = process.env) {
  const secret = env.AUTH_SECRET ?? "";
  if (secret.length >= 32) return secret;
  if (env.NODE_ENV === "production" && !isBuilding(env)) {
    throw new Error(AUTH_SECRET_ERROR);
  }
  return DEV_SESSION_PASSWORD;
}

/**
 * Called once when the server boots (src/instrumentation.ts). Returns an error
 * message when a production server would fall back to the demo secret, so the
 * process exits before it serves a single request.
 */
export function bootSecretProblem(env: NodeJS.ProcessEnv = process.env) {
  try {
    resolveSessionPassword(env);
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : AUTH_SECRET_ERROR;
  }
}
