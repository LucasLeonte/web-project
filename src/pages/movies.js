import { fetchMovies } from "../api/fetchMovies";
import { navigateTo } from "../router.js";

export async function moviesPage() {
  const app = document.querySelector("#app");
  app.classList.remove("homepage");
  app.innerHTML = `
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
