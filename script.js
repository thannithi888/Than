document.addEventListener("DOMContentLoaded", () => {
  const rootElement = document.documentElement;
  const themeToggleButton = document.getElementById("theme-toggle");

  if (!themeToggleButton) {
    return;
  }

  // แก้ไขข้อความบนปุ่มสลับโหมดได้ที่นี่
  const themeLabels = {
    light: "โหมดมืด",
    dark: "โหมดสว่าง"
  };

  function updateThemeButton(currentTheme) {
    const isDark = currentTheme === "dark";
    themeToggleButton.textContent = isDark ? themeLabels.dark : themeLabels.light;
    themeToggleButton.setAttribute("aria-pressed", String(isDark));
  }

  updateThemeButton(rootElement.getAttribute("data-bs-theme") || "light");

  themeToggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    rootElement.setAttribute("data-bs-theme", nextTheme);
    updateThemeButton(nextTheme);
  });
});
