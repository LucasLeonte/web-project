import { fetchMovies } from "../api/fetchMovies";
import { renderMoviePage } from "./moviePage";

export async function moviesPage() {
  document.querySelector("#app").innerHTML = `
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
  </div>

  <div class="setting-container">
    <label for="filter">Filter:</label>
    <select id="filter" name="filter">
      <option value="popular">Popular</option>
      <option value="top_rated">Top Rated</option>
      <option value="upcoming">Upcoming</option>
    </select>
  </div>
  
  <div class="setting-container">
    <label for="genre">Genre:</label>
    <select id="genre" name="genre">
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
  </div>

  <div class="movies-container">
    <h1>Popular</h1>
    <h2 id="loading">Loading movies...</h2>
    <div class="movie-grid"></div>
  </div>
  `;
  await renderMovies();
}

async function renderMovies() {
  try {
    const movies = await fetchMovies();
    const movieGrid = document.querySelector(".movie-grid");
    const loadingText = document.querySelector("#loading");
    loadingText.style.display = "none";

    movies.results.forEach((element) => {
      const movieElement = document.createElement("div");
      movieElement.innerHTML = `<p>${element.title}</p>`;

      const img = document.createElement("img");
      img.src = `https://image.tmdb.org/t/p/w500${element.poster_path}`;

      movieElement.addEventListener("click", async () => {
        renderMoviePage(element.id);
      });

      movieElement.appendChild(img);
      movieGrid.appendChild(movieElement);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
