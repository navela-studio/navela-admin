import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { securityHeaders } from "./headers.ts";

describe("security headers", () => {
  it("sets the baseline headers on every response", () => {
    const keys = securityHeaders.map((header) => header.key);
    assert.deepEqual(keys, [
      "Content-Security-Policy",
      "X-Content-Type-Options",
      "X-Frame-Options",
      "Referrer-Policy",
      "Permissions-Policy",
      "Cross-Origin-Opener-Policy",
      "Strict-Transport-Security",
      "X-DNS-Prefetch-Control",
    ]);
    const csp = securityHeaders[0]?.value ?? "";
    assert.match(csp, /frame-ancestors 'none'/);
    assert.match(csp, /object-src 'none'/);
    assert.equal(
      securityHeaders.find((header) => header.key === "X-Content-Type-Options")?.value,
      "nosniff",
    );
  });
});
