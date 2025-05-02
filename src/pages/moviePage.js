import { fetchMovieById } from "../api/fetchMovieById";

export async function renderMoviePage(movieId) {
  const app = document.querySelector("#app");
  app.classList.remove("homepage");
  app.innerHTML = `
      <div class="movie-details">
        <div class="movie-poster">
          <img src="" alt="Movie Poster" id="movie-poster" />
        </div>
        <div class="movie-info">
          <h1 id="movie-title">Loading...</h1>
          <p id="movie-overview"></p>
          <p id="movie-release-date"></p>
          <p id="movie-genres"></p>
          <p id="movie-runtime"></p>
          <p id="movie-language"></p>
          <p id="movie-rating"></p>
          <button id="add-to-favorites-button" class="heart-button"></button>
          <button id="go-back-button">Go Back</button>
        </div>
      </div>
  `;

  document.getElementById("go-back-button").addEventListener("click", () => {
    history.back();
  });

  const favoritesButton = document.getElementById("add-to-favorites-button");

  // Check if the movie is already in favorites
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  if (favorites.includes(movieId)) {
    favoritesButton.classList.add("filled");
  }

  // Toggle favorites functionality
  favoritesButton.addEventListener("click", () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (favorites.includes(movieId)) {
      // Remove from favorites
      const index = favorites.indexOf(movieId);
      favorites.splice(index, 1);
      favoritesButton.classList.remove("filled");
    } else {
      // Add to favorites
      favorites.push(movieId);
      favoritesButton.classList.add("filled");
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
  });

  await renderMovieDetails(movieId);
}

async function renderMovieDetails(movieId) {
  try {
    const movie = await fetchMovieById(movieId);
    const date = movie.release_date.split("-");

    document.getElementById("movie-title").textContent = movie.title;
    document.getElementById(
      "movie-poster"
    ).src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
    document.getElementById(
      "movie-overview"
    ).innerHTML = `<strong>Overview:</strong> ${movie.overview}`;
    document.getElementById(
      "movie-release-date"
    ).innerHTML = `<strong>Release Date:</strong> ${date[2]}/${date[1]}/${date[0]}`;
    document.getElementById(
      "movie-genres"
    ).innerHTML = `<strong>Genres:</strong> ${movie.genres
      .map((genre) => genre.name)
      .join(", ")}`;
    document.getElementById(
      "movie-runtime"
    ).innerHTML = `<strong>Runtime:</strong> ${movie.runtime} minutes`;
    document.getElementById(
      "movie-language"
    ).innerHTML = `<strong>Original Language:</strong> ${movie.original_language.toUpperCase()}`;
    document.getElementById(
      "movie-rating"
    ).innerHTML = `<strong>Rating:</strong> ${movie.vote_average}/10 (${movie.vote_count} votes)`;
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}
