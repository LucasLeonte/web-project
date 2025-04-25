import { homePage } from "./pages/home";
import { moviesPage } from "./pages/movies";

document.getElementById("movies").addEventListener("click", (event) => {
  event.preventDefault(); // Prevent page reload --> fix with router
  moviesPage();
});

await homePage();
