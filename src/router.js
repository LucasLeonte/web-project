const routes = {
  "/": () => import("./pages/home.js").then((module) => module.homePage),
  "/movies": () =>
    import("./pages/movies.js").then((module) => module.moviesPage),
  // "/account": () => import("./pages/account.js"),
  //   "/about": () => import("./pages/about.js"),
  //   "/contact": () => import("./pages/contact.js"),
};

export async function handleRoute() {
  const path = window.location.pathname;
  const route = routes[path] || routes["/"];
  const renderPage = await route();

  await renderPage();
}

export function navigateTo(path) {
  window.history.pushState({}, "", path);
  handleRoute();
}

window.addEventListener("popstate", handleRoute);
