// public/js/tabs.js
function hideAllMainTabs() {
  document.querySelectorAll(".tab-section").forEach(s => s.style.display = "none");
}
function hideAllShortcutSections() {
  document.querySelectorAll(".shortcut-section").forEach(s => s.style.display = "none");
}
function closeMenu() {
  const menu = document.getElementById("shortcutMenu");
  if (menu) menu.style.display = "none";
}

function openTab(tabName) {
  hideAllMainTabs();
  hideAllShortcutSections();
  closeMenu();
  const el = document.getElementById(tabName);
  if (el) el.style.display = "block";
  if (typeof window.resizeCharts === "function") window.resizeCharts();
}

function openSection(sectionId) {
  hideAllMainTabs();
  hideAllShortcutSections();
  closeMenu();
  const el = document.getElementById(sectionId);
  if (el) el.style.display = "block";
  if (typeof window.resizeCharts === "function") window.resizeCharts();
}

function toggleMenu() {
  const menu = document.getElementById("shortcutMenu");
  if (!menu) return;
  menu.style.display = (menu.style.display === "block") ? "none" : "block";
}

document.addEventListener("click", function (e) {
  if (e.target.closest && e.target.closest('.menu-container')) return;
  closeMenu();
});

document.addEventListener("DOMContentLoaded", () => {
  openTab("profile");
});
