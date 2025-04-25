import { fetchMovieById } from "../api/fetchMovieById";
import { moviesPage } from "./movies";

export async function renderMoviePage(movieId) {
  document.querySelector("#app").innerHTML = `
    <h1>Loading...</h1>
    <div class="movie-details"></div>
  `;
  await renderMovieDetails(movieId);
}

async function renderMovieDetails(movieId) {
  try {
    const movie = await fetchMovieById(movieId);

    const h1 = document.querySelector("h1");
    const movieDetails = document.querySelector(".movie-details");

    h1.innerHTML = movie.title;

    const img = document.createElement("img");
    img.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

    const overview = document.createElement("p");
    overview.innerHTML = `<strong>Overview:</strong> ${movie.overview}`;

    const releaseDate = document.createElement("p");
    const date = movie.release_date.split("-");
    releaseDate.innerHTML = `<strong>Release Date:</strong> ${date[2]}/${date[1]}/${date[0]}`;

    const genres = document.createElement("p");
    genres.innerHTML = `<strong>Genres:</strong> ${movie.genres
      .map((genre) => genre.name)
      .join(", ")}`;

    const runtime = document.createElement("p");
    runtime.innerHTML = `<strong>Runtime:</strong> ${movie.runtime} minutes`;

    const originalLanguage = document.createElement("p");
    originalLanguage.innerHTML = `<strong>Original Language:</strong> ${movie.original_language.toUpperCase()}`;

    const rating = document.createElement("p");
    rating.innerHTML = `<strong>Rating:</strong> ${movie.vote_average}/10 (${movie.vote_count} votes)`;

    const returnBtn = document.createElement("button");
    returnBtn.innerHTML = "Return to Movies";
    returnBtn.onclick = () => {
      moviesPage();
    };

    const textWrapper = document.createElement("div");
    textWrapper.appendChild(overview);
    textWrapper.appendChild(releaseDate);
    textWrapper.appendChild(genres);
    textWrapper.appendChild(runtime);
    textWrapper.appendChild(originalLanguage);
    textWrapper.appendChild(rating);
    textWrapper.appendChild(returnBtn);

    movieDetails.appendChild(img);
    movieDetails.appendChild(textWrapper);
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}
