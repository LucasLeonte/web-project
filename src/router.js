const routes = {
  "/": () => import("./pages/home.js").then((module) => module.homePage),
  "/movies": () =>
    import("./pages/movies.js").then((module) => module.moviesPage),
  "/movie/:id": (id) =>
    import("./pages/moviePage.js").then((module) => module.renderMoviePage(id)),
  "/favorites": () =>
    import("./pages/favorites.js").then((module) => module.favoritesPage),
};

export async function handleRoute() {
  const app = document.querySelector("#app");

  // Determine the current path and parameters
  const path = window.location.pathname;
  const match = path.match(/^\/movie\/(\d+)$/); // Match dynamic movie route

  // Switch between homepage and other pages
  if (path === "/") {
    app.classList.add("homepage");
  } else {
    app.classList.remove("homepage");
  }

  if (match) {
    const movieId = match[1];
    const renderPage = routes["/movie/:id"];
    await renderPage(movieId);
  } else {
    const route = routes[path] || routes["/"];
    const renderPage = await route();
    await renderPage();
  }
}

export function navigateTo(path) {
  window.history.pushState({}, "", path);
  handleRoute();
}

window.addEventListener("popstate", handleRoute);
