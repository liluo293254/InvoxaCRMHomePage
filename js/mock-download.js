(function () {
  "use strict";
  var params = new URLSearchParams(window.location.search);
  var file = params.get("file") || "unknown";
  var el = document.getElementById("file-hint");
  if (el) {
    el.textContent = "Requested file: " + file;
  }
})();
