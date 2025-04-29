import { handleRoute, navigateTo } from "./router.js";

document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const path = event.target.getAttribute("href");
    navigateTo(path);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const themeSwitcher = document.getElementById("theme-switcher");
  const body = document.body;

  // Check localStorage for the saved theme
  const savedTheme = localStorage.getItem("theme") || "dark-theme";
  body.classList.add(savedTheme);

  // Update the button content based on the current theme
  themeSwitcher.textContent = savedTheme === "dark-theme" ? "🌙" : "☀️";

  // Add event listener to the theme switcher button
  themeSwitcher.addEventListener("click", () => {
    if (body.classList.contains("light-theme")) {
      body.classList.remove("light-theme");
      localStorage.setItem("theme", "dark-theme");
      themeSwitcher.textContent = "🌙"; // Moon icon for dark theme
    } else {
      body.classList.add("light-theme");
      localStorage.setItem("theme", "light-theme");
      themeSwitcher.textContent = "☀️"; // Sun icon for light theme
    }
  });
});

handleRoute();
