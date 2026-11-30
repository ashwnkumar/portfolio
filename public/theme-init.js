(() => {
  const root = document.documentElement;
  const storageKey = "theme";

  try {
    const storedTheme = localStorage.getItem(storageKey) || "system";
    const theme =
      storedTheme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : storedTheme;

    root.classList.remove("light", "dark");
    root.classList.add(theme);
    root.style.colorScheme = theme;
  } catch {
    // Keep the page usable when browser storage is unavailable.
  }
})();
