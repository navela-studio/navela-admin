import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DEV_SESSION_PASSWORD, resolveSessionPassword } from "./secret.ts";

const longSecret = "x".repeat(32);

describe("session secret", () => {
  it("uses a long AUTH_SECRET when one is set", () => {
    assert.equal(resolveSessionPassword({ AUTH_SECRET: longSecret, NODE_ENV: "production" }), longSecret);
  });

  it("keeps the demo fallback outside production", () => {
    assert.equal(resolveSessionPassword({ NODE_ENV: "development" }), DEV_SESSION_PASSWORD);
  });

  it("keeps the demo fallback while Next is building", () => {
    assert.equal(
      resolveSessionPassword({ NODE_ENV: "production", NEXT_PHASE: "phase-production-build" }),
      DEV_SESSION_PASSWORD,
    );
  });

  it("refuses to boot a production server on the demo fallback", () => {
    assert.throws(
      () => resolveSessionPassword({ NODE_ENV: "production", npm_lifecycle_event: "start" }),
      /AUTH_SECRET/,
    );
  });
});
