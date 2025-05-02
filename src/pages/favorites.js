import { makeMovieGrid, lazyLoadImages } from "./movies.js"; // Import lazyLoadImages
import { fetchMovieById } from "../api/fetchMovieById";

export async function favoritesPage() {
  const app = document.querySelector("#app");
  app.innerHTML = `
        <h1>Favorites</h1>
        <h2 id="loading">Loading movies...</h2>
        <div id="favorites-list" class="movie-grid"></div>
    `;

  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (favorites.length === 0) {
    document.querySelector("#loading").style.display = "none";
    document.getElementById("favorites-list").innerHTML = `
      <p style="text-align: center; font-size: 1.2rem;">No favorite movies found.</p>
    `;
    return;
  }

  const favoriteMovies = [];
  for (const movieId of favorites) {
    try {
      const movie = await fetchMovieById(movieId);
      favoriteMovies.push(movie);
    } catch (error) {
      console.error(`Error fetching movie with ID ${movieId}:`, error);
    }
  }

  makeMovieGrid(favoriteMovies); // Render the grid
  lazyLoadImages(); // Ensure lazy loading is applied to the images
}
