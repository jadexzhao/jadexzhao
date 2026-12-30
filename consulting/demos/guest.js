"use strict";
const languages = [...document.querySelectorAll("[data-language]")];
const translated = [...document.querySelectorAll("[data-en][data-zh]")];
const checks = [...document.querySelectorAll(".checklist input")];
let currentLanguage = "en";
function updateProgress() {
  const count = checks.filter(input => input.checked).length;
  document.getElementById("progress").textContent = currentLanguage === "en" ? count + " of " + checks.length + " complete" : "已完成 " + count + " / " + checks.length + " 项";
}
for (const button of languages) button.addEventListener("click", () => {
  currentLanguage = button.dataset.language;
  document.documentElement.lang = currentLanguage === "en" ? "en-US" : "zh-Hans";
  document.title = currentLanguage === "en" ? "Guest guide demo | Indy Local Collective" : "入住指南演示 | Indy Local Collective";
  translated.forEach(el => { el.textContent = el.dataset[currentLanguage]; });
  languages.forEach(el => { el.setAttribute("aria-pressed", String(el === button)); });
  document.querySelector(".guide-nav").setAttribute("aria-label", currentLanguage === "en" ? "Guide contents" : "指南目录");
  document.querySelector(".language").setAttribute("aria-label", currentLanguage === "en" ? "Guide language" : "指南语言");
  updateProgress();
});
checks.forEach(input => input.addEventListener("change", updateProgress));
document.getElementById("reset").addEventListener("click", () => { checks.forEach(input => { input.checked = false; }); updateProgress(); });
document.getElementById("print-guide").addEventListener("click", () => window.print());
updateProgress();
