export async function register() {
  // Only the Node.js server can refuse to boot. The Edge bundle skips this.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { assertBootSecret } = await import("./lib/auth/boot");
    assertBootSecret();
  }
}
