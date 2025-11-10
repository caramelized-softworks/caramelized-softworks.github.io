// /version.js
const SITE_VERSION = "0.3.0";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".site-version").forEach(el => {
    el.textContent = SITE_VERSION;
  });
});
