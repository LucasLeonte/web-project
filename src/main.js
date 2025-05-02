import { handleRoute, navigateTo } from "./router.js";

// Set up navigation links to use client-side routing
function setupNavigation() {
  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const path = event.target.getAttribute("href");
      navigateTo(path);
    });
  });
}

// Initialize theme based on saved preference or default to dark theme
function initializeTheme() {
  const themeSwitcher = document.getElementById("theme-switcher");
  const body = document.body;

  // Load the saved theme from localStorage or default to "dark-theme"
  const savedTheme = localStorage.getItem("theme") || "dark-theme";
  body.classList.add(savedTheme);

  // Set the theme switcher button icon
  themeSwitcher.textContent = savedTheme === "dark-theme" ? "🌙" : "☀️";

  // Add event listener to toggle theme
  themeSwitcher.addEventListener("click", () => {
    const isLightTheme = body.classList.contains("light-theme");
    body.classList.toggle("light-theme", !isLightTheme);
    localStorage.setItem("theme", isLightTheme ? "dark-theme" : "light-theme");
    themeSwitcher.textContent = isLightTheme ? "🌙" : "☀️"; // Update icon
  });
}

// Initialize the application
function initializeApp() {
  setupNavigation();
  initializeTheme();
  handleRoute(); // Handle the initial route
}

// Run the application once the DOM is fully loaded
document.addEventListener("DOMContentLoaded", initializeApp);
