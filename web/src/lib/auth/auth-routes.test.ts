import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/** Auth.js actions served by app/api/auth/[...nextauth]; a sibling route with one of these names shadows it. */
const AUTHJS_ACTIONS = ["providers", "session", "csrf", "signin", "signout", "callback", "verify-request", "error", "webauthn-options"];

describe("custom /api/auth routes", () => {
  it("do not shadow Auth.js endpoints", () => {
    const dir = path.join(process.cwd(), "src/app/api/auth");
    const custom = readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("["))
      .map((d) => d.name);
    expect(custom.filter((name) => AUTHJS_ACTIONS.includes(name))).toEqual([]);
  });
});
