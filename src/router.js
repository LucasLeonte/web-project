// Define routes and their corresponding page loaders
const routes = {
  "/": () => import("./pages/home.js").then((module) => module.homePage),
  "/movies": () =>
    import("./pages/movies.js").then((module) => module.moviesPage),
  "/movie/:id": (id) =>
    import("./pages/moviePage.js").then((module) => module.renderMoviePage(id)),
  "/favorites": () =>
    import("./pages/favorites.js").then((module) => module.favoritesPage),
};

// Handle routing based on the current path
export async function handleRoute() {
  const app = document.querySelector("#app");
  const path = window.location.pathname;

  // Match dynamic movie route (e.g., /movie/:id)
  const match = path.match(/^\/movie\/(\d+)$/);

  // Toggle homepage class based on the current path
  app.classList.toggle("homepage", path === "/");

  if (match) {
    // Handle dynamic movie route
    const movieId = match[1];
    const renderPage = routes["/movie/:id"];
    await renderPage(movieId);
  } else {
    // Handle static routes or fallback to the homepage
    const route = routes[path] || routes["/"];
    const renderPage = await route();
    await renderPage();
  }
}

// Navigate to a new path and update the route
export function navigateTo(path) {
  window.history.pushState({}, "", path);
  handleRoute();
}

// Listen for browser navigation events (e.g., back/forward)
window.addEventListener("popstate", handleRoute);
