// Общий скрипт страниц «Цены / Условия / Возврат»: язык (как на главной — localStorage "lang"), шапка и подвал.
(function () {
  const ruDefault = (navigator.language || "en").toLowerCase().startsWith("ru") || (navigator.language || "").toLowerCase().startsWith("uk");
  let lang = localStorage.getItem("lang") || (ruDefault ? "ru" : "en");
  function apply(l) {
    lang = l; localStorage.setItem("lang", l);
    document.documentElement.lang = l;
    document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.set === l));
    const t = document.querySelector("meta[name=title-" + l + "]");
    if (t) document.title = t.content;
  }
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang button").forEach((b) => (b.onclick = () => apply(b.dataset.set)));
    apply(lang);
  });
})();
