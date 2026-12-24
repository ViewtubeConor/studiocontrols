import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const appPath = fileURLToPath(new URL("../app.js", import.meta.url));

test("the main application event-handler script parses without duplicate lexical declarations", () => {
  assert.doesNotThrow(
    () => execFileSync(process.execPath, ["--check", appPath], { stdio: "pipe" }),
    "app.js must parse before the browser can initialize the primitive library"
  );
});
