(function () {
  "use strict";
  var root = document.getElementById("root");
  var client = null;
  var authListenerAdded = false;
  var busy = false;

  function byId(id) { return document.getElementById(id); }
  function showMessage(message, kind) {
    var list = byId("ask-messages");
    if (!list) return;
    var item = document.createElement("div");
    item.className = "ask-message " + (kind || "assistant");
    item.textContent = message;
    list.appendChild(item);
    list.scrollTop = list.scrollHeight;
  }
  function setSetup(message) {
    var el = byId("ask-setup");
    if (el) el.textContent = message;
  }
  function showSession(session) {
    var auth = byId("ask-auth");
    var chat = byId("ask-chat");
    if (auth) auth.hidden = !!session;
    if (chat) chat.hidden = !session;
  }
  function init() {
    var panel = byId("ask-assistant");
    if (!root || !panel || panel.dataset.initialized === "true") return;
    panel.dataset.initialized = "true";
    var config = window.TAKHLEEQ_SUPABASE_CONFIG || {};
    if (!config.url || !config.publishableKey || !window.supabase || !window.supabase.createClient) {
      setSetup("AI connection is not configured yet. The app interface is ready, but a Supabase project and secure server-side AI key must be configured before live answers can work.");
      byId("ask-auth").hidden = true;
      return;
    }
    try {
      if (!client) client = window.supabase.createClient(config.url, config.publishableKey);
    } catch (error) {
      setSetup("Could not initialize the secure connection. Check the Supabase URL and publishable key.");
      byId("ask-auth").hidden = true;
      return;
    }
    setSetup("Secure connection available. Sign in or create an account to start.");
    client.auth.getSession().then(function (result) {
      showSession(result.data && result.data.session);
    }).catch(function () {
      setSetup("Could not check your sign-in session. Refresh and try again.");
    });
    if (!authListenerAdded) {
      authListenerAdded = true;
      client.auth.onAuthStateChange(function (_event, session) {
        showSession(session);
        setSetup(session ? "Signed in. Ask your question below." : "Sign in to use Ask Takhleeq.");
      });
    }
  }
  async function auth(action) {
    if (!client) return;
    var email = byId("ask-email").value.trim();
    var password = byId("ask-password").value;
    if (!email || password.length < 8) {
      setSetup("Enter a valid email and a password with at least 8 characters.");
      return;
    }
    setSetup(action === "signup" ? "Creating your account…" : "Signing in…");
    var result = action === "signup"
      ? await client.auth.signUp({ email: email, password: password })
      : await client.auth.signInWithPassword({ email: email, password: password });
    if (result.error) {
      setSetup(result.error.message);
      return;
    }
    if (action === "signup" && !result.data.session) {
      setSetup("Account created. Check your email to confirm it, then sign in.");
    } else {
      setSetup("Signed in. Ask your question below.");
      showSession(result.data.session);
    }
  }
  async function send() {
    if (!client || busy) return;
    var input = byId("ask-prompt");
    var prompt = input.value.trim();
    if (!prompt) return;
    if (prompt.length > 6000) { showMessage("Please keep your question under 6,000 characters.", "error"); return; }
    var sessionResult = await client.auth.getSession();
    var session = sessionResult.data && sessionResult.data.session;
    if (!session) { showMessage("Please sign in again to continue.", "error"); showSession(null); return; }
    showMessage(prompt, "user");
    input.value = "";
    busy = true;
    var button = byId("ask-send");
    button.disabled = true;
    button.textContent = "Thinking…";
    try {
      var response = await fetch(configUrl() + "/functions/v1/ai-assistant", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + session.access_token,
          "apikey": window.TAKHLEEQ_SUPABASE_CONFIG.publishableKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt: prompt, mode: "idea" })
      });
      var payload = await response.json().catch(function () { return {}; });
      if (!response.ok) throw new Error(payload.error || "The AI service could not answer. Please try again.");
      showMessage(payload.result || "The assistant returned an empty answer.", "assistant");
    } catch (error) {
      showMessage(error.message || "Could not reach Ask Takhleeq. Please try again.", "error");
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = "Send question";
    }
  }
  function configUrl() { return window.TAKHLEEQ_SUPABASE_CONFIG.url.replace(/\/$/, ""); }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || !target.id) return;
    if (target.id === "ask-signin") auth("signin").catch(function () { setSetup("Sign-in failed. Please try again."); });
    if (target.id === "ask-signup") auth("signup").catch(function () { setSetup("Account creation failed. Please try again."); });
    if (target.id === "ask-send") send();
    if (target.id === "ask-signout" && client) client.auth.signOut().then(function () { showSession(null); });
  });
  document.addEventListener("keydown", function (event) {
    if (event.target && event.target.id === "ask-prompt" && (event.ctrlKey || event.metaKey) && event.key === "Enter") send();
  });
  new MutationObserver(init).observe(root, { childList: true, subtree: true });
  init();
})();