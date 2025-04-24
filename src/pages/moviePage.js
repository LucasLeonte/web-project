import { fetchMovieById } from "../api/fetchMovieById";
import { homePage } from "./home";

export async function renderMoviePage(movieId) {
  document.querySelector("#app").innerHTML = `
    <h1>Loading...</h1>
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
    overview.innerHTML = `<strong>Overview:</strong> ${element.overview}`;

    const releaseDate = document.createElement("p");
    releaseDate.innerHTML = `<strong>Release Date:</strong> ${element.release_date}`;

    const genres = document.createElement("p");
    genres.innerHTML = `<strong>Genres:</strong> ${element.genres
      .map((genre) => genre.name)
      .join(", ")}`;

    const runtime = document.createElement("p");
    runtime.innerHTML = `<strong>Runtime:</strong> ${element.runtime} minutes`;

    const rating = document.createElement("p");
    rating.innerHTML = `<strong>Rating:</strong> ${element.vote_average} / 10 (${element.vote_count} votes)`;

    const returnBtn = document.createElement("button");
    returnBtn.innerHTML = "Return to Movies";
    returnBtn.onclick = () => {
      homePage();
    };

    const textWrapper = document.createElement("div");
    textWrapper.appendChild(overview);
    textWrapper.appendChild(releaseDate);
    textWrapper.appendChild(genres);
    textWrapper.appendChild(runtime);
    textWrapper.appendChild(rating);
    textWrapper.appendChild(returnBtn);

    movieDetails.appendChild(img);
    movieDetails.appendChild(textWrapper);
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}
