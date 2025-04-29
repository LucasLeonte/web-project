export function favoritesPage() {
  const app = document.querySelector("#app");
  app.innerHTML = `
        <h1>Favorites</h1>
        <div id="favorites-list"></div>
    `;
}
