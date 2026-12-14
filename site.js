/**
 * Progressive enhancement only. Site works without this file.
 * - Marks current nav item from pathname when aria-current is missing
 * - Honours prefers-reduced-motion for in-page TOC jumps
 */
(function () {
  "use strict";

  function currentFile() {
    var path = window.location.pathname || "";
    var parts = path.split("/");
    var file = parts[parts.length - 1] || "index.html";
    if (!file || file.indexOf(".") === -1) return "index.html";
    return file;
  }

  function markCurrentNav() {
    var nav = document.querySelector(".site-nav[aria-label='Site']");
    if (!nav) return;
    if (nav.querySelector("[aria-current='page']")) return;

    var file = currentFile();
    var workPages = {
      "index.html": true,
      "serve-it.html": true,
      "nashville-acc.html": true,
      "middle-way-house.html": true,
      "bloomington.html": true,
      "digital-humans.html": true,
      "hhsp.html": true
    };

    var links = nav.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      var name = href.split("/").pop().split("#")[0];
      if (name === file) {
        links[i].setAttribute("aria-current", "page");
        return;
      }
      if (name === "index.html" && workPages[file]) {
        links[i].setAttribute("aria-current", "page");
        return;
      }
    }
  }

  function softTocScroll() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var toc = document.querySelector(".toc");
    if (!toc) return;
    toc.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || target.tagName !== "A") return;
      var href = target.getAttribute("href") || "";
      if (href.charAt(0) !== "#") return;
      var id = href.slice(1);
      var el = document.getElementById(id);
      if (!el) return;
      event.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (history.replaceState) {
        history.replaceState(null, "", href);
      }
      if (typeof el.focus === "function") {
        el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      }
    });
  }

  markCurrentNav();
  softTocScroll();
})();
