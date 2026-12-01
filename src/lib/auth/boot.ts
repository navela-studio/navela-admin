import { bootSecretProblem } from "./secret";

/** Exits the `next start` process when AUTH_SECRET is missing or short. */
export function assertBootSecret(env: NodeJS.ProcessEnv = process.env) {
  const problem = bootSecretProblem(env);
  if (!problem) return;
  console.error(`✖ ${problem} Refusing to start. Set AUTH_SECRET to 32 or more random characters.`);
  process.exit(1);
}
