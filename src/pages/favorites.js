import { makeMovieGrid, lazyLoadImages } from "./movies.js";
import { fetchMovieById } from "../api/fetchMovieById";

// Render the Favorites page
export async function favoritesPage() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <h1>Favorites</h1>
    <h2 id="loading">Loading movies...</h2>
    <div id="favorites-list" class="movie-grid"></div>
  `;

  // Retrieve favorite movie IDs from localStorage
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (favorites.length === 0) {
    // Display a message if no favorites are found
    document.querySelector("#loading").style.display = "none";
    document.getElementById("favorites-list").innerHTML = `
      <p style="text-align: center; font-size: 1.2rem;">No favorite movies found.</p>
    `;
    return;
  }

  try {
    // Fetch all favorite movies in parallel
    const favoriteMovies = await Promise.all(
      favorites.map((movieId) => fetchMovieById(movieId))
    );

    // Render the favorite movies
    makeMovieGrid(favoriteMovies);
    lazyLoadImages(); // Apply lazy loading to images
  } catch (error) {
    console.error("Error fetching favorite movies:", error);
    document.querySelector("#loading").style.display = "none";
    document.getElementById("favorites-list").innerHTML = `
      <p style="text-align: center; font-size: 1.2rem; color: red;">
        Failed to load favorite movies. Please try again later.
      </p>
    `;
  }
}
