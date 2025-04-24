import { fetchMovies } from "../api/fetchMovies";
import { renderMoviePage } from "./moviePage";

export async function homePage() {
  document.querySelector("#app").innerHTML = `
  <h1>Welcome to TMDB Project!</h1>
  <h2 id="loading">Loading movies...</h2>
  <div class="movie-grid"></div>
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
        console.log(element.id);

        renderMoviePage(element.id);
      });

      movieElement.appendChild(img);
      movieGrid.appendChild(movieElement);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
