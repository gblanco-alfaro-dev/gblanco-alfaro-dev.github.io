// Shows the site in English or Spanish. Both texts are in each page, marked with
// lang="en" / lang="es"; style.css hides the one not chosen. Without JavaScript,
// the site is in English (the full game page shows both).
// Load it in <head> after <title>, so the page doesn't flash.
(function () {
  var LANGUAGES = ["en", "es"];
  var KEY = "language";
  var root = document.documentElement;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (error) { return null; }
  }

  function store(language) {
    try { localStorage.setItem(KEY, language); } catch (error) { /* private mode */ }
  }

  // ?lang=es in the address, then the last choice, then the browser's languages
  function initialLanguage() {
    var fromAddress = new URLSearchParams(location.search).get("lang");
    var candidates = [fromAddress, stored()].concat(navigator.languages || [navigator.language]);

    for (var i = 0; i < candidates.length; i++) {
      var code = String(candidates[i] || "").slice(0, 2).toLowerCase();
      if (LANGUAGES.indexOf(code) !== -1) {
        if (candidates[i] === fromAddress) store(code);
        return code;
      }
    }
    return "en";
  }

  function apply(language) {
    root.lang = language;
    root.setAttribute("data-lang", language);

    // <title data-en="..." data-es="...">
    var title = document.querySelector("title");
    document.title = title.getAttribute("data-" + language) || document.title;

    // Attributes that can't hold two texts: data-en-alt / data-es-alt, and so on
    ["alt", "aria-label"].forEach(function (name) {
      document.querySelectorAll("[data-es-" + name + "]").forEach(function (element) {
        element.setAttribute(name, element.getAttribute("data-" + language + "-" + name));
      });
    });

    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-set-lang") === language));
    });
  }

  var language = initialLanguage();
  apply(language);

  document.addEventListener("DOMContentLoaded", function () {
    apply(language);

    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        language = button.getAttribute("data-set-lang");
        store(language);
        apply(language);

        // Drop ?lang= so that reloading keeps the new choice
        var address = new URL(location.href);
        address.searchParams.delete("lang");
        history.replaceState(null, "", address);
      });
    });
  });
})();
