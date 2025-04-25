import { handleRoute, navigateTo } from "./router.js";

document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const path = event.target.getAttribute("href");
    navigateTo(path);
  });
});

handleRoute();
