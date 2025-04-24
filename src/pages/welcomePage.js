import { fetchData } from "../js/api/fetchData";
import { renderMoviePage } from "./moviePage";

export async function welcomePage() {
  document.querySelector("#app").innerHTML = `
  <h1>Welcome to TMDB Project</h1>
  <div class="movie-grid"></div>
  `;
  await renderWelcomePage();
}

async function renderWelcomePage() {
  try {
    const data = await fetchData();
    const movieGrid = document.querySelector(".movie-grid");

    data.results.forEach((element) => {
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

    // console.log(data.results);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
