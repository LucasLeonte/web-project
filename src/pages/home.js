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

  // Fetch and render movies for each category
  await Promise.all([
    fetchAndRenderMovies("popular", ".popular-movies"),
    fetchAndRenderMovies("upcoming", ".upcoming-movies"),
    fetchAndRenderMovies("top_rated", ".top-rated-movies"),
  ]);

  document.querySelector("#loading").style.display = "none";

  setupSearch();
}

// Fetch movies and render them in the specified container
async function fetchAndRenderMovies(category, containerSelector) {
  const movies = await fetchMovies(category);
  renderMovies(movies.results, containerSelector);
}

// Render movies in a container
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

  // Add click event listeners to movie cards
  container.querySelectorAll(".movie-card").forEach((card) => {
    card.addEventListener("click", () => {
      const movieId = card.getAttribute("data-id");
      navigateTo(`/movie/${movieId}`);
    });
  });
}

// Set up search functionality
function setupSearch() {
  const searchInput = document.getElementById("search");
  const searchButton = document.getElementById("search-button");

  const handleSearch = () => {
    const query = searchInput.value.trim();
    if (query) searchMovies(query);
  };

  searchButton.addEventListener("click", handleSearch);
  searchInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") handleSearch();
  });
}

// Search for movies and render results
const searchMovies = async (query) => {
  const data = await fetchMoviesBySearch(query);
  if (data.results.length > 0) {
    renderSearchResults(data.results);
  } else {
    renderNoResults();
  }
};

// Render search results
const renderSearchResults = (movies) => {
  const moviesWithPosters = movies.filter((movie) => movie.poster_path);
  let searchSection = document.querySelector(".search-results-section");

  if (!searchSection) {
    searchSection = createSearchSection();
  }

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

  container.querySelectorAll(".movie-card").forEach((card) => {
    card.addEventListener("click", () => {
      const movieId = card.getAttribute("data-id");
      navigateTo(`/movie/${movieId}`);
    });
  });
};

// Render "No results found" message
function renderNoResults() {
  let searchSection = document.querySelector(".search-results-section");
  if (!searchSection) {
    searchSection = createSearchSection();
  }

  const container = searchSection.querySelector(".search-results");
  container.innerHTML = `
    <p style="font-size: 1.2rem; text-align: center;">
      No results found. Please try a different search query.
    </p>
  `;
}

// Create a search results section
function createSearchSection() {
  const searchSection = document.createElement("div");
  searchSection.classList.add("movies-section", "search-results-section");
  searchSection.innerHTML = `
    <h2>Search Results</h2>
    <div class="movies search-results"></div>
  `;
  const popularSection = document.querySelector(".popular-movies-section");
  popularSection.parentNode.insertBefore(searchSection, popularSection);
  return searchSection;
}
