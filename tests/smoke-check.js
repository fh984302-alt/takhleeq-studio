// Run with: node tests/smoke-check.js
const fs = require("node:fs");
const assert = require("node:assert/strict");

const html = fs.readFileSync("index.html", "utf8");
const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
const worker = fs.readFileSync("sw.js", "utf8");

for (const feature of ["Dashboard", "Idea Lab", "My Projects", "Timeline", "Notes Visualizer", "Portfolio"]) {
  assert.ok(html.includes(feature), `Missing app section: ${feature}`);
}
assert.equal(manifest.name, "Takhleeq Studio");
assert.ok(manifest.icons.some(icon => icon.src === "icon.svg"));
assert.ok(html.includes('href="manifest.json"'), "Manifest link missing");
assert.ok(html.includes('register("./sw.js")'), "Service worker registration missing");
assert.ok(worker.includes("addEventListener(\"fetch\""), "Offline fetch handler missing");

console.log("Takhleeq Studio static smoke checks passed.");
