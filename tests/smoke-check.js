// Run from repository root: node tests/smoke-check.js
const fs = require("node:fs");
const assert = require("node:assert/strict");

const html = fs.readFileSync("index.html", "utf8");
const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
const worker = fs.readFileSync("sw.js", "utf8");
const privacy = fs.readFileSync("privacy.html", "utf8");

for (const feature of ["Dashboard", "Idea Lab", "My Projects", "Timeline", "Notes Visualizer", "Portfolio", "Evidence Vault"]) {
  assert.ok(html.includes(feature), `Missing app section: ${feature}`);
}
for (const behavior of ["editproject", "deleteproject", "editTask", "saveEvidence", "restoreBackup", "makeplan"]) {
  assert.ok(html.includes(behavior), `Missing expected behavior: ${behavior}`);
}
assert.equal(manifest.name, "Takhleeq Studio");
assert.ok(manifest.icons.some(icon => icon.src === "icon.svg"));
assert.ok(html.includes('href="manifest.json"'), "Manifest link missing");
assert.ok(html.includes('register("./sw.js")'), "Service worker registration missing");
assert.ok(worker.includes('addEventListener("fetch"'), "Offline fetch handler missing");
assert.ok(privacy.includes("localStorage") || privacy.includes("locally"), "Privacy page should explain local data storage");

console.log("Takhleeq Studio static smoke checks passed.");
