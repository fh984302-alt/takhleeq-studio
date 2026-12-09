// Run from repository root: node tests/smoke-check.js
const fs = require("node:fs");
const assert = require("node:assert/strict");

const html = fs.readFileSync("index.html", "utf8");
const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
const worker = fs.readFileSync("sw.js", "utf8");
const privacy = fs.readFileSync("privacy.html", "utf8");

for (const feature of ["Dashboard", "Idea Lab", "My Projects", "Timeline", "Notes Visualizer", "Portfolio", "Evidence Vault", "Ask Takhleeq"]) {
  assert.ok(html.includes(feature), `Missing app section: ${feature}`);
}
for (const behavior of ["editproject", "deleteproject", "editTask", "saveEvidence", "restoreBackup", "makeplan", "projectId", "20*1024*1024", "replace the workspace", "No projects match your search", "4*1024*1024", "evidenceSize", "applyLanguage", "ڈیش بورڈ", "translateUI", "آپ کا خیال", "Main navigation", "min-height:44px", "Skip to main content", "aria-live=\"polite\"", "MutationObserver", "data-goto", "role=\"button\"", "ask-takhleeq.js", "ask-load", "ask-model-status", "ask-send", "FREE · ON-DEVICE AI"]) {
  assert.ok(html.includes(behavior), `Missing expected behavior: ${behavior}`);
}
assert.equal(manifest.name, "Takhleeq Studio");
assert.ok(manifest.icons.some(icon => icon.src === "icon.svg"));
assert.ok(html.includes('href="manifest.json"'), "Manifest link missing");
assert.ok(html.includes('register("./sw.js")'), "Service worker registration missing");
assert.ok(worker.includes('addEventListener("fetch"'), "Offline fetch handler missing");
assert.ok(privacy.includes("localStorage") || privacy.includes("locally"), "Privacy page should explain local data storage");

assert.ok(worker.includes("takhleeq-studio-v7"), "Service worker cache version should be bumped");
assert.ok(worker.includes("request.mode === \"navigate\""), "Navigation should refresh from network when online");
assert.ok(worker.includes("\"./TERMS.html\""), "Terms page should be included in the offline app shell");


const vm = require("node:vm");
const notes = fs.readFileSync("notes-visualizer.js", "utf8");
assert.ok(notes.includes("data-notes-reset"), "Notes Visualizer clear control missing");
assert.ok(notes.includes("Copy is unavailable"), "Notes Visualizer copy fallback missing");
assert.ok(notes.includes("function esc(value)"), "Notes Visualizer must escape user text before rendering HTML");
assert.ok(notes.includes("data-flip"), "Notes Visualizer flashcards must expose review controls");
assert.ok(notes.includes("createObjectURL"), "Notes Visualizer download action missing");
new vm.Script(notes, { filename: "notes-visualizer.js" });
const inlineScripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
assert.ok(inlineScripts.length > 0, "No inline application scripts found");
inlineScripts.forEach((match, index) => {
  new vm.Script(match[1], { filename: `index.html:inline-script-${index + 1}` });
});


const listeners = {};
const visual = { innerHTML: "", textContent: "" };
const notesInput = { value: "Biology <script>alert(1)</script>\nCell membrane protects the cell." };
const fakeDocument = {
  addEventListener: (name, fn) => { listeners[name] = fn; },
  getElementById: (id) => id === "visual" ? visual : id === "notes" ? notesInput : null,
  createElement: () => ({ style: {} }),
  head: { appendChild: () => {} }
};
const fakeWindow = { document: fakeDocument, navigator: {}, Blob: function(){}, URL: {}, setTimeout };
vm.runInNewContext(notes, fakeWindow, { filename: "notes-visualizer-runtime.js" });
assert.equal(typeof listeners.click, "function", "Notes Visualizer click handler must register");
const click = (selector, element) => listeners.click({
  target: { closest: (query) => query === selector ? element : null },
  preventDefault: () => {}, stopImmediatePropagation: () => {}
});
click("[data-visual]", { dataset: { visual: "map" } });
assert.ok(visual.innerHTML.includes("&lt;script&gt;"), "Notes Visualizer must escape HTML in user notes");
assert.ok(!visual.innerHTML.includes("<script>"), "User notes must never become executable HTML");
click("[data-visual]", { dataset: { visual: "flash" } });
assert.ok(visual.innerHTML.includes("data-flip"), "Flashcard mode should render review cards");
assert.ok(visual.innerHTML.includes("Cell membrane protects the cell"), "Visualizer should preserve note content");
const flash = {
  classList: { toggle: () => true },
  setAttribute: (name, value) => { flash[name] = value; },
  querySelector: () => ({ textContent: "" })
};
click("[data-flip]", flash);
assert.equal(flash["aria-pressed"], "true", "Flashcard review state should be keyboard/screen-reader exposed");
click("[data-visual]", { dataset: { visual: "summary" } });
assert.ok(visual.innerHTML.includes("Quick revision summary"), "Summary mode should render its heading");
assert.ok(visual.innerHTML.includes("Cell membrane protects the cell"), "Summary mode should preserve key points");
click("[data-notes-reset]", {});
assert.equal(visual.innerHTML, "", "Clear result should remove generated output");


const assistantClient = fs.readFileSync("ask-takhleeq.js", "utf8");
const edge = fs.readFileSync("supabase/functions/ai-assistant/index.ts", "utf8");
const publicConfig = fs.readFileSync("cloud-config.js", "utf8");
assert.ok(html.includes('src="./ask-takhleeq.js"'), "Ask Takhleeq client must be loaded");
assert.ok(html.includes('data-page="assistant"'), "Ask Takhleeq navigation missing");
assert.ok(html.includes('id="ask-prompt"'), "Ask Takhleeq prompt input missing");
assert.ok(assistantClient.includes('@huggingface/transformers@3'), "Free local AI runtime missing");
assert.ok(assistantClient.includes('onnx-community/Qwen2.5-0.5B-Instruct'), "Compact local model missing");
assert.ok(assistantClient.includes("loadingPromise"), "Concurrent AI model requests should share one loading promise");
assert.ok(assistantClient.includes("if (button) button.disabled = true"), "Idea Lab must load AI when the Ask Takhleeq screen is not mounted");
assert.ok(assistantClient.includes("if (sendButton) sendButton.disabled = false"), "AI setup must tolerate the send button not being mounted");
assert.ok(assistantClient.includes('device: (navigator.gpu ? "webgpu" : "wasm")'), "Local WebGPU/WASM execution missing");
assert.ok(!assistantClient.includes('functions/v1/ai-assistant'), "Browser must not call paid cloud AI");
assert.ok(!html.includes('supabase-js@2'), "Unused Supabase browser client should not load");
assert.ok(!html.includes('ask-signin') && !html.includes('ask-signup'), "Free local AI must not require an account");
new vm.Script(assistantClient, { filename: "ask-takhleeq.js" });

console.log("Takhleeq Studio static, syntax, Notes Visualizer runtime, and Ask Takhleeq integration checks passed.");
