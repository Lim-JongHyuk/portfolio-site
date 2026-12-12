// Run before paint to keep the saved color theme consistent between pages.
try {
  document.documentElement.classList.toggle("dark", localStorage.getItem("theme") === "dark");
} catch {
  // Storage may be unavailable in private browsing or local-file mode.
}
