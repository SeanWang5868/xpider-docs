// A link to a version in the changelog opens the closed block around it.
function openTarget() {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!target) return;
  const block = target.closest("details") || target.querySelector(":scope > details");
  if (block && !block.open) { block.open = true; target.scrollIntoView(); }
}
window.addEventListener("hashchange", openTarget);
window.addEventListener("DOMContentLoaded", openTarget);
// Printing shows everything.
window.addEventListener("beforeprint", () => document.querySelectorAll("details.series").forEach((d) => { d.open = true; }));
