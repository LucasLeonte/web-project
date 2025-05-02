import { fetchMovies } from "../api/fetchMovies";
import { navigateTo } from "../router.js";
import { fetchMoviesBySearch } from "../api/fetchMoviesBySearch.js";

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
    <h2 id="loading">Loading movies...</h2>
    <div class="movies-section popular-movies-section">
      <h2>Popular Movies</h2>
      <div class="movies popular-movies"></div>
    </div>
    <div class="movies-section upcoming-movies-section">
      <h2>Upcoming Movies</h2>
      <div class="movies upcoming-movies"></div>
    </div>
    <div class="movies-section top-rated-movies-section">
      <h2>Top Rated Movies</h2>
      <div class="movies top-rated-movies"></div>
    </div>
  `;

  // Fetch and render popular movies
  const popularMovies = await fetchMovies("popular");
  renderMovies(popularMovies.results, ".popular-movies");

  // Fetch and render upcoming movies
  const upcomingMovies = await fetchMovies("upcoming");
  renderMovies(upcomingMovies.results, ".upcoming-movies");

  // Fetch and render top-rated movies
  const topRatedMovies = await fetchMovies("top_rated");
  renderMovies(topRatedMovies.results, ".top-rated-movies");

  document.querySelector("#loading").style.display = "none";

  const searchInput = document.getElementById("search");

  document.getElementById("search-button").addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query) {
      searchMovies(query);
    }
  });

  searchInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      const query = searchInput.value.trim();
      if (query) {
        searchMovies(query);
      }
    }
  });
}

function renderMovies(movies, containerSelector) {
  const container = document.querySelector(containerSelector);
  container.innerHTML = movies
    .slice(0, 15) // Limit to 15 movies
    .map(
      (movie) => `
      <div class="movie-card" data-id="${movie.id}">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" />
        <p>${movie.title}</p>
      </div>
    `
    )
    .join("");

  const movieCards = document.querySelectorAll(
    `${containerSelector} .movie-card`
  );
  movieCards.forEach((card) => {
    card.addEventListener("click", () => {
      const movieId = card.getAttribute("data-id");
      navigateTo(`/movie/${movieId}`);
    });
  });
}

const searchMovies = async (query) => {
  const data = await fetchMoviesBySearch(query);

  if (data.results.length > 0) {
    renderSearchResults(data.results);
  } else {
    renderNoResults();
  }
};

function renderSearchResults(movies) {
  // Filter out movies without a poster
  const moviesWithPosters = movies.filter((movie) => movie.poster_path);

  // Check if the search results section already exists
  let searchSection = document.querySelector(".search-results-section");
  if (!searchSection) {
    // Create a new section for search results
    searchSection = document.createElement("div");
    searchSection.classList.add("movies-section", "search-results-section");
    searchSection.innerHTML = `
      <h2>Search Results</h2>
      <div class="movies search-results"></div>
    `;
    const popularSection = document.querySelector(".popular-movies-section");
    popularSection.parentNode.insertBefore(searchSection, popularSection);
  }

  // Render movies in the search results section
  const container = searchSection.querySelector(".search-results");
  container.innerHTML = moviesWithPosters
    .map(
      (movie) => `
      <div class="movie-card" data-id="${movie.id}">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" />
        <p>${movie.title}</p>
      </div>
    `
    )
    .join("");

  const movieCards = container.querySelectorAll(".movie-card");
  movieCards.forEach((card) => {
    card.addEventListener("click", () => {
      const movieId = card.getAttribute("data-id");
      navigateTo(`/movie/${movieId}`);
    });
  });
}

function renderNoResults() {
  // Check if the search results section already exists
  let searchSection = document.querySelector(".search-results-section");
  if (!searchSection) {
    // Create a new section for search results
    searchSection = document.createElement("div");
    searchSection.classList.add("movies-section", "search-results-section");
    searchSection.innerHTML = `
      <h2>Search Results</h2>
      <div class="movies search-results"></div>
    `;
    const popularSection = document.querySelector(".popular-movies-section");
    popularSection.parentNode.insertBefore(searchSection, popularSection);
  }

  // Display "No results found" message
  const container = searchSection.querySelector(".search-results");
  container.innerHTML = `
    <p style="font-size: 1.2rem; text-align: center;">
      No results found. Please try a different search query.
    </p>
  `;
}
