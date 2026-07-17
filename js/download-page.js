(function () {
  "use strict";
  var cfg = window.INVOXA_DOWNLOADS;
  if (!cfg) return;

  ["windows", "macos", "linux"].forEach(function (key) {
    var item = cfg[key];
    if (!item) return;
    var link = document.getElementById("dl-" + key);
    var sha = document.getElementById("sha-" + key);
    if (link) {
      link.href = item.href;
      link.textContent = item.label;
      if (cfg.mock) {
        link.setAttribute("data-mock", "true");
      }
    }
    if (sha) {
      sha.innerHTML = "<code>sha256: " + item.sha256 + "</code>";
    }
  });
})();
