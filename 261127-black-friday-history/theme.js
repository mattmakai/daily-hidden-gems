(() => {
  const key = "black-friday-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let preference;
  let control;

  try {
    preference = localStorage.getItem(key);
  } catch {
    // The switch still works when the browser blocks local storage.
  }

  function applyTheme() {
    const dark = preference === "dark" || (preference !== "light" && system.matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    if (themeColor) themeColor.content = "#000000";
    if (control) control.checked = dark;
  }

  applyTheme();
  system.addEventListener("change", applyTheme);
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) {
      preference = event.newValue;
      applyTheme();
    }
  });
  document.addEventListener("DOMContentLoaded", () => {
    control = document.getElementById("dark-mode");
    applyTheme();
    control.addEventListener("change", () => {
      preference = control.checked ? "dark" : "light";
      applyTheme();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // Keep the current page in the chosen theme.
      }
    });
  });
})();
