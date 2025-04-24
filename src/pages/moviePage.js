import { fetchMovieById } from "../js/api/fetchMovieById";

export async function renderMoviePage(movieId) {
  document.querySelector("#app").innerHTML = `
    <h1></h1>
    <div class="movie-details"></div>
  `;
  await renderMovieDetails(movieId);
}

async function renderMovieDetails(movieId) {
  try {
    const element = await fetchMovieById(movieId);

    const h1 = document.querySelector("h1");
    const movieDetails = document.querySelector(".movie-details");

    h1.innerHTML = element.title;

    const img = document.createElement("img");
    img.src = `https://image.tmdb.org/t/p/w500${element.poster_path}`;

    const overview = document.createElement("p");
    overview.innerHTML = element.overview;

    movieDetails.appendChild(img);
    movieDetails.appendChild(overview);
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}
