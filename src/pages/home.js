import { fetchMovies } from "../api/fetchMovies";
import { navigateTo } from "../router.js";

export async function homePage() {
  const app = document.querySelector("#app");
  app.classList.add("homepage");
  app.innerHTML = `
    <div class="home-container">
      <h1>Welcome to TMDB Project!</h1>
      <div class="search-bar">
        <input type="text" id="search" placeholder="Search for movies..." />
        <button id="search-button">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-search">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </div>
    </div>
    <div class="popular-movies-section">
      <h2>Popular Movies</h2>
      <div class="popular-movies"></div>
    </div>
  `;

  const movies = await fetchMovies();
  renderPopularMovies(movies.results);
}

function renderPopularMovies(movies) {
  const popularMoviesContainer = document.querySelector(".popular-movies");
  popularMoviesContainer.innerHTML = movies
    .slice(0, 10)
    .map(
      (movie) => `
      <div class="movie-card" data-id="${movie.id}">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" />
        <p>${movie.title}</p>
      </div>
    `
    )
    .join("");

  const movieCards = document.querySelectorAll(".movie-card");
  movieCards.forEach((card) => {
    card.addEventListener("click", () => {
      const movieId = card.getAttribute("data-id");
      navigateTo(`/movie/${movieId}`);
    });
  });
}
