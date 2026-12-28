// MEDUSA Motion — revela seções na rolagem, anima título gigante palavra a palavra
// e liga o controle antes/depois. Sem biblioteca, sem rastreamento.
(function () {
  "use strict";
  document.documentElement.classList.add("mm-js");
  document.querySelectorAll(".mm-giant").forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    words.forEach(function (w, i) {
      var wrap = document.createElement("span"); wrap.className = "mm-word";
      var inner = document.createElement("span"); inner.textContent = w;
      inner.style.transitionDelay = (i * 90) + "ms";
      wrap.appendChild(inner); el.appendChild(wrap);
      el.appendChild(document.createTextNode(" "));
    });
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("mm-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  document.querySelectorAll("[data-reveal], .mm-giant").forEach(function (el) { io.observe(el); });
  document.querySelectorAll(".mm-compare").forEach(function (box) {
    var range = box.querySelector("input[type=range]");
    if (!range) return;
    range.addEventListener("input", function () {
      box.style.setProperty("--mm-pos", range.value + "%");
    });
  });
  // mm-fallback: se algo travar, nada fica invisível
  setTimeout(function () {
    document.querySelectorAll("[data-reveal]:not(.mm-in), .mm-giant:not(.mm-in)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.2) el.classList.add("mm-in");
    });
  }, 2500);
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-reveal], .mm-giant").forEach(function (el) { el.classList.add("mm-in"); });
  }
})();
