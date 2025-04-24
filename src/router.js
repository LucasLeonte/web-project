// Dit zorgt ervoor dat alleen de code voor de huidige pagina
// wordt geladen, niet voor alle pagina's tegelijk.

const routes = {
  "/": () => import("./pages/home.js"),
  //   "/movies": () => import("./pages/movies.js"),
  //   "/about": () => import("./pages/about.js"),
  //   "/contact": () => import("./pages/contact.js"),
};

async function handleRoute() {
  const path = window.location.pathname;
  const route = routes[path] || routes["/"];
  const module = await route();

  // Render de geïmporteerde module
  const { render } = module;
  render(document.querySelector("#app"));
}

window.addEventListener("popstate", handleRoute);
handleRoute();
