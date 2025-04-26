import { fetchMovies } from "../api/fetchMovies";
import { renderMoviePage } from "./moviePage";

export async function moviesPage() {
  document.querySelector("#app").innerHTML = `
    <h1>Popular</h1>
    <div class="flex-container">
      <div class="setting-container">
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

        <button id="apply-filters">Apply Filters</button>
        <button id="reset-filters">Reset Filters</button>
      </div>

      <h2 id="loading">Loading movies...</h2>
      <div class="movie-grid"></div>
    </div>
  `;

  await renderMovies();

  // Event listeners for filters
  document
    .getElementById("apply-filters")
    .addEventListener("click", applyFilters);
  document
    .getElementById("reset-filters")
    .addEventListener("click", resetFilters);
}

async function renderMovies() {
  try {
    const movies = await fetchMovies();
    makeMovieGrid(movies.results);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

function applyFilters() {
  const sortValue = document.getElementById("sort").value;
  const genreValue = document.getElementById("genre").value;

  fetchMovies()
    .then((movies) => {
      let filteredMovies = movies.results;

      // Apply sorting
      filteredMovies = sortMovies(filteredMovies, sortValue);

      // Apply genre filtering
      if (genreValue) {
        filteredMovies = filteredMovies.filter((movie) =>
          movie.genre_ids.includes(parseInt(genreValue))
        );
      }

      makeMovieGrid(filteredMovies);
    })
    .catch((error) => console.error("Error fetching data:", error));
}

function resetFilters() {
  document.getElementById("sort").selectedIndex = 0;
  document.getElementById("genre").selectedIndex = 0;
  renderMovies();
}

function sortMovies(movies, sortValue) {
  switch (sortValue) {
    case "pop-desc":
      return movies.sort((a, b) => b.popularity - a.popularity);
    case "pop-asc":
      return movies.sort((a, b) => a.popularity - b.popularity);
    case "date-desc":
      return movies.sort(
        (a, b) => new Date(b.release_date) - new Date(a.release_date)
      );
    case "date-asc":
      return movies.sort(
        (a, b) => new Date(a.release_date) - new Date(b.release_date)
      );
    case "title-start":
      return movies.sort((a, b) => a.title.localeCompare(b.title));
    case "title-end":
      return movies.sort((a, b) => b.title.localeCompare(a.title));
    default:
      return movies;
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

    movieElement.addEventListener("click", () => renderMoviePage(movie.id));

    movieElement.appendChild(img);
    movieElement.innerHTML += `<p>${movie.title}</p>`;
    movieGrid.appendChild(movieElement);
  });
}
