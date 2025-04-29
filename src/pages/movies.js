import { fetchMovies } from "../api/fetchMovies";
import { navigateTo } from "../router.js";

export async function moviesPage() {
  const app = document.querySelector("#app");
  app.classList.remove("homepage");
  app.innerHTML = `
    <h1>All Movies</h1>
    <div class="flex-container">
      <div class="setting-container">
      <label for="category">Category:</label>
        <select id="category" name="category">
          <option value="discover">All Movies</option>
          <option value="popular">Popular</option>
          <option value="top_rated">Top Rated</option>
          <option value="upcoming">Upcoming</option>
          <option value="now_playing">Now Playing</option>
        </select>
        
        <label for="sort">Sort:</label>
        <select id="sort" name="sort">
          <option value="pop-desc">Popularity Descending</option>
          <option value="pop-asc">Popularity Ascending</option>
          <option value="date-desc">Release Date Descending</option>
          <option value="date-asc">Release Date Ascending</option>
          <option value="title-start">Title (A-Z)</option>
          <option value="title-end">Title (Z-A)</option>
        </select>
      
        <label for="genre">Genre:</label>
        <select id="genre" name="genre">
          <option value="">All Genres</option>
          <option value="28">Action</option>
          <option value="12">Adventure</option>
          <option value="16">Animation</option>
          <option value="35">Comedy</option>
          <option value="80">Crime</option>
          <option value="99">Documentary</option>
          <option value="18">Drama</option>
          <option value="10751">Family</option>
          <option value="14">Fantasy</option>
          <option value="36">History</option>
          <option value="27">Horror</option>
          <option value="10402">Music</option>
          <option value="9648">Mystery</option>
          <option value="10749">Romance</option>
          <option value="878">Science Fiction</option>
          <option value="10770">TV Movie</option>
          <option value="53">Thriller</option>
          <option value="10752">War</option>
          <option value="37">Western</option>
        </select>

        <label for="rating">Rating:</label>
        <select id="rating" name="rating">
          <option value="">All Ratings</option>
          <option value="8">8 and above</option>
          <option value="7">7 and above</option>
          <option value="6">6 and above</option>
          <option value="5">5 and above</option>
        </select>

        <label for="year">Release Year:</label>
        <input type="number" id="year" name="year" placeholder="e.g., 2020" />

        <button id="apply-filters">Apply Filters</button>
        <button id="reset-filters">Reset Filters</button>
      </div>

      <h2 id="loading">Loading movies...</h2>
      <div class="movie-grid"></div>
    </div>
  `;

  document
    .getElementById("apply-filters")
    .addEventListener("click", applyFilters);
  document
    .getElementById("reset-filters")
    .addEventListener("click", resetFilters);

  await renderMovies();
}

async function renderMovies(filter = "discover") {
  try {
    const movies = await fetchMovies(filter);
    makeMovieGrid(movies.results);
    return movies.results; // Return the movies array for filtering and sorting
  } catch (error) {
    console.error("Error fetching data:", error);
    return []; // Return an empty array in case of an error
  }
}

function makeMovieGrid(movies) {
  const movieGrid = document.querySelector(".movie-grid");
  movieGrid.innerHTML = "";
  document.querySelector("#loading").style.display = "none";

  movies.forEach((movie) => {
    const movieElement = document.createElement("div");
    movieElement.classList.add("movie-element");

    const img = document.createElement("img");
    img.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
    img.alt = movie.title;

    movieElement.addEventListener("click", () =>
      navigateTo(`/movie/${movie.id}`)
    );

    movieElement.appendChild(img);
    movieElement.innerHTML += `<p>${movie.title}</p>`;
    movieGrid.appendChild(movieElement);
  });
}

function applyFilters() {
  const categoryDropdown = document.getElementById("category");
  const categoryValue = categoryDropdown.value;
  const categoryText =
    categoryDropdown.options[categoryDropdown.selectedIndex].innerText; // Get the inner text of the selected option
  const sortValue = document.getElementById("sort").value;
  const genreValue = document.getElementById("genre").value;
  const ratingValue = document.getElementById("rating").value;
  const yearValue = document.getElementById("year").value;

  // Update the <h1> text dynamically
  document.querySelector("h1").textContent = categoryText;

  // Fetch movies based on the selected category
  renderMovies(categoryValue).then((movies) => {
    let filteredMovies = [...movies]; // Create a copy of the movies array

    // Apply genre filter
    if (genreValue) {
      filteredMovies = filteredMovies.filter((movie) =>
        movie.genre_ids.includes(parseInt(genreValue))
      );
    }

    // Apply rating filter
    if (ratingValue) {
      filteredMovies = filteredMovies.filter(
        (movie) => movie.vote_average >= parseFloat(ratingValue)
      );
    }

    // Apply release year filter
    if (yearValue) {
      filteredMovies = filteredMovies.filter(
        (movie) =>
          new Date(movie.release_date).getFullYear() === parseInt(yearValue)
      );
    }

    // Apply sorting
    filteredMovies = sortMovies(filteredMovies, sortValue);

    if (filteredMovies.length === 0) {
      document.querySelector(".movie-grid").innerHTML =
        '<h2 style="display: block">No movies found matching the filters.</h2>';
      return;
    }

    // Render the filtered and sorted movies
    makeMovieGrid(filteredMovies);
  });
}

function sortMovies(movies, sortValue) {
  switch (sortValue) {
    case "pop-desc":
      return movies.sort((a, b) => b.popularity - a.popularity); // Sort by popularity descending
    case "pop-asc":
      return movies.sort((a, b) => a.popularity - b.popularity); // Sort by popularity ascending
    case "date-desc":
      return movies.sort(
        (a, b) => new Date(b.release_date) - new Date(a.release_date)
      ); // Sort by release date descending
    case "date-asc":
      return movies.sort(
        (a, b) => new Date(a.release_date) - new Date(b.release_date)
      ); // Sort by release date ascending
    case "title-start":
      return movies.sort((a, b) => a.title.localeCompare(b.title)); // Sort by title A-Z
    case "title-end":
      return movies.sort((a, b) => b.title.localeCompare(a.title)); // Sort by title Z-A
    default:
      return movies; // Return the original array if no sort value is provided
  }
}

function resetFilters() {
  document.getElementById("sort").selectedIndex = 0;
  document.getElementById("genre").selectedIndex = 0;
  document.getElementById("rating").selectedIndex = 0;
  document.getElementById("year").value = "";
  renderMovies();
}
