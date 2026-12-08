/* Takhleeq Studio — FREE local Notes Visualizer. No API, account, or paid service. */
(function () {
  "use strict";
  var latestText = "", latestMode = "summary";
  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];
    });
  }
  function splitNotes(source) {
    return source.split(/\r?\n|[.!?;•]+/).map(function (s) {
      return s.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim();
    }).filter(Boolean).slice(0, 40);
  }
  function render(mode, source) {
    latestText = source; latestMode = mode;
    var lines = splitNotes(source), target = document.getElementById("visual");
    if (!target) return;
    if (!lines.length) { target.textContent = "Add a few clear points to visualize your notes."; return; }
    var title = lines[0].slice(0, 70), body = "";
    if (mode === "map") {
      body = '<div class="notes-map"><div class="notes-map-center">' + esc(title) + '</div><div class="notes-map-branches">' +
        (lines.slice(1).map(function (line, i) { return '<div class="notes-map-branch"><span class="notes-map-number">' + (i + 1) + '</span>' + esc(line) + '</div>'; }).join("") || '<div class="notes-map-branch">Add more lines to create branches</div>') +
        '</div></div>';
    } else if (mode === "flash") {
      body = '<div class="notes-flash-grid">' + lines.map(function (line, i) {
        return '<button type="button" class="notes-flash" data-flip="' + i + '" aria-pressed="false"><span class="notes-flash-label">KEY POINT ' + (i + 1) + '</span><strong>' + esc(line) + '</strong><span class="notes-flash-hint">Tap when reviewed</span></button>';
      }).join("") + '</div>';
    } else {
      body = '<div class="notes-summary"><h3>Quick revision summary</h3><p><strong>Main topic:</strong> ' + esc(title) + '</p><ul>' +
        lines.slice(1, 13).map(function (line) { return '<li>' + esc(line) + '</li>'; }).join("") +
        '</ul><p class="notes-count">' + lines.length + ' key points · processed on this device</p></div>';
    }
    target.innerHTML = body + '<div class="notes-tools"><button type="button" class="btn alt" data-notes-download>Download study notes</button><button type="button" class="btn alt" data-notes-copy>Copy text</button><button type="button" class="btn alt" data-notes-reset>Clear result</button></div>';
  }
  document.addEventListener("click", function (event) {
    var visual = event.target.closest("[data-visual]");
    if (visual) {
      event.preventDefault(); event.stopImmediatePropagation();
      var field = document.getElementById("notes"), source = field ? field.value.trim() : "";
      if (!source) { var emptyToast = document.getElementById("toast"); if (emptyToast) { emptyToast.textContent = "Paste your notes first."; emptyToast.style.display = "block"; } return; }
      render(visual.dataset.visual, source); return;
    }
    var flip = event.target.closest("[data-flip]");
    if (flip) {
      var reviewed = flip.classList.toggle("is-reviewed");
      flip.setAttribute("aria-pressed", String(reviewed));
      var hint = flip.querySelector(".notes-flash-hint");
      if (hint) hint.textContent = reviewed ? "Reviewed ✓" : "Tap when reviewed";
      return;
    }
    if (event.target.closest("[data-notes-reset]")) {
      var output = document.getElementById("visual");
      if (output) output.innerHTML = "";
      latestText = ""; latestMode = "summary"; return;
    }
    if (event.target.closest("[data-notes-download]")) {
      var blob = new Blob(["TAKHLEEQ STUDIO — NOTES\nMode: " + latestMode + "\n\n" + latestText], {type:"text/plain;charset=utf-8"});
      var url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = "takhleeq-study-notes.txt"; a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000); return;
    }
    if (event.target.closest("[data-notes-copy]")) {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        var unavailable = document.getElementById("toast");
        if (unavailable) { unavailable.textContent = "Copy is unavailable. Use Download instead."; unavailable.style.display = "block"; }
        return;
      }
      navigator.clipboard.writeText(latestText).then(function () {
        var t = document.getElementById("toast"); if (t) { t.textContent = "Notes copied."; t.style.display = "block"; }
      }).catch(function () {
        var t = document.getElementById("toast"); if (t) { t.textContent = "Copy failed. Try Download instead."; t.style.display = "block"; }
      });
    }
  }, true);
  var style = document.createElement("style");
  style.textContent = ".notes-map{margin-top:16px;padding:20px;background:#f8f3eb;border:1px solid #e9dfd2;border-radius:14px}.notes-map-center{max-width:420px;margin:0 auto 16px;padding:14px;background:#76563e;color:white;border-radius:12px;text-align:center;font-weight:bold}.notes-map-branches{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}.notes-map-branch{display:flex;gap:9px;align-items:flex-start;background:#fffdf9;border:1px solid #dfd1c0;border-radius:10px;padding:12px;line-height:1.5;color:#604a37}.notes-map-number{flex:0 0 22px;height:22px;border-radius:50%;background:#eee4d7;display:grid;place-items:center;font-size:11px}.notes-flash-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-top:16px}.notes-flash{min-height:130px;text-align:left;padding:16px;border:1px solid #dfd1c0;border-radius:12px;background:#fffdf9;color:#604a37;cursor:pointer}.notes-flash.is-reviewed{background:#eee8df;border-color:#a17b5d}.notes-flash-label,.notes-flash-hint{display:block;font-size:10px;color:#897d70}.notes-flash strong{display:block;margin:12px 0;line-height:1.5}.notes-summary{margin-top:16px;padding:18px;background:#fffdf9;border:1px solid #e9dfd2;border-radius:12px;line-height:1.7}.notes-count{font-size:11px;color:#897d70}.notes-tools{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}";
  document.head.appendChild(style);
})();