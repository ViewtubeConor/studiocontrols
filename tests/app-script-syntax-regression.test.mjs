import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("app.js parses successfully so library rendering and design initialization can run", () => {
  const result = spawnSync(process.execPath, ["--check", new URL("../app.js", import.meta.url).pathname], {
    encoding: "utf8"
  });
  assert.equal(result.status, 0, `app.js must remain valid JavaScript:\n${result.stderr}`);
});
