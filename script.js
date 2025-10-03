// privacy.js — only sets today's date for "Effective Date"
// No data collection or tracking

(function () {
  const el = document.getElementById("effectiveDate");
  if (!el) return;
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  el.textContent = `${yyyy}-${mm}-${dd}`;
})();
