/* Takhleeq Studio — genuinely free, local AI. No API key, account, server or billing. */
(function () {
  "use strict";
  var generator = null, loadingPromise = null, busy = false, history = [];
  var MODEL = "onnx-community/Qwen2.5-0.5B-Instruct";
  function byId(id) { return document.getElementById(id); }
  function status(message) { var el = byId("ask-model-status"); if (el) el.textContent = message; }
  function downloadProgress(info) {
    var el = byId("ask-model-status"); if (!el || !info || typeof info !== "object") return;
    var pct = Number(info.progress);
    if (Number.isFinite(pct)) el.textContent = "Downloading " + (info.file || "AI model") + " · " + Math.max(0, Math.min(100, Math.round(pct))) + "%";
    else if (info.status) el.textContent = "AI setup: " + info.status + (info.file ? " · " + info.file : "");
  }
  function message(text, kind) {
    var list = byId("ask-messages"); if (!list) return;
    var item = document.createElement("div");
    item.className = "ask-message " + (kind || "assistant");
    item.textContent = text; list.appendChild(item); list.scrollTop = list.scrollHeight;
  }
  async function loadModel() {
    if (generator) return generator;
    if (loadingPromise) return loadingPromise;
    var button = byId("ask-load");
    if (button) button.disabled = true;
    status("Loading the free AI engine…");
    loadingPromise = (async function () {
      try {
        var mod = await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3");
        var options = { dtype: "q4", progress_callback: downloadProgress };
        status("Preparing the compact AI model… keep this tab open during the first download.");
        if (navigator.gpu) {
          try {
            status("Trying WebGPU acceleration…");
            generator = await mod.pipeline("text-generation", MODEL, Object.assign({}, options, { device: "webgpu" }));
          } catch (gpuError) {
            generator = null;
            status("WebGPU could not start. Switching to compatibility mode…");
          }
        }
        if (!generator) generator = await mod.pipeline("text-generation", MODEL, Object.assign({}, options, { device: "wasm" }));
        status("Free on-device AI is ready.");
        if (button) { button.textContent = "AI ready ✓"; button.disabled = true; }
        var sendButton = byId("ask-send");
        if (sendButton) sendButton.disabled = false;
        message("I'm ready. Ask your first question!", "assistant");
        return generator;
      } catch (error) {
        generator = null;
        status("Could not load the model. Check internet, available memory and browser compatibility, then try again.");
        message("The free local AI could not start: " + (error && error.message ? error.message : "unknown error") + ". No payment or API key is needed.", "error");
        if (button) button.disabled = false;
        return null;
      } finally { loadingPromise = null; }
    })();
    return loadingPromise;
  }
  window.TakhleeqAI = {
    ready: function () { return !!generator; },
    createPlan: async function (idea) {
      if (!generator) await loadModel();
      if (!generator) throw new Error("The free on-device model could not be loaded. Check your connection and browser.");
      var prompt = "Create a practical, detailed but realistic project plan for this idea: " + idea +
        "\nReturn clear headings for: Project summary; goal and target audience; core features or deliverables; requirements and resources; step-by-step execution plan with actionable numbered tasks; suggested timeline by phase; estimated cost considerations without inventing exact prices; risks and solutions; first three actions. State assumptions where details are missing. Keep it useful for a beginner. Do not claim tasks have been completed.";
      var output = await generator([
        { role: "system", content: "You are Takhleeq Studio's project planner. Produce structured, specific, realistic plans. Avoid invented facts and label estimates as estimates." },
        { role: "user", content: prompt }
      ], { max_new_tokens: 650, temperature: 0.45, repetition_penalty: 1.08 });
      var generated = output && output[0] && output[0].generated_text;
      var answer = Array.isArray(generated) ? generated[generated.length - 1].content : String(generated || "");
      if (!answer.trim()) throw new Error("The model returned an empty plan. Please try a shorter idea.");
      return answer.trim();
    }
  };
  async function send() {
    if (!generator || busy) return;
    var field = byId("ask-prompt"), sendButton = byId("ask-send");
    var prompt = field ? field.value.trim() : "";
    if (!prompt) return;
    if (prompt.length > 2500) { message("Please keep your question under 2,500 characters.", "error"); return; }
    busy = true; if (sendButton) sendButton.disabled = true;
    message(prompt, "user"); field.value = ""; status("Thinking on your device…");
    history.push({ role: "user", content: prompt });
    try {
      var messages = [{
        role: "system",
        content: "You are Ask Takhleeq, a helpful, clear assistant for creative projects, learning and study. Be accurate, concise and supportive. If unsure, say so. Do not claim internet access."
      }].concat(history.slice(-8));
      var output = await generator(messages, { max_new_tokens: 180, temperature: 0.65, repetition_penalty: 1.08 });
      var generated = output && output[0] && output[0].generated_text;
      var answer = Array.isArray(generated) ? generated[generated.length - 1].content : String(generated || "");
      if (!answer.trim()) answer = "I couldn't form an answer. Please try asking in a simpler way.";
      history.push({ role: "assistant", content: answer.trim() });
      history = history.slice(-8);
      message(answer.trim(), "assistant"); status("Ready · processed on this device");
    } catch (error) {
      history.pop();
      message("I couldn't generate a response. Try a shorter question or restart the model.", "error");
      status("AI is ready, but that response failed.");
    } finally { busy = false; if (sendButton) sendButton.disabled = false; }
  }
  document.addEventListener("click", function (event) {
    var target = event.target; if (!target || !target.id) return;
    if (target.id === "ask-load") loadModel();
    if (target.id === "ask-send") send();
    if (target.id === "ask-clear") {
      history = [];
      var list = byId("ask-messages");
      if (list) list.innerHTML = "";
      message("Chat cleared. Your questions are not uploaded to a server.", "assistant");
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.target && event.target.id === "ask-prompt" && (event.ctrlKey || event.metaKey) && event.key === "Enter") send();
  });
})();