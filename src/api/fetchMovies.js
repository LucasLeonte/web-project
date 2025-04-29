export async function fetchMovies(filter = "discover") {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMGNjZTg2NDE4MDliZTQ1MjQwMzg0NjZkZjAxNThkZSIsIm5iZiI6MTc0NTI1MjUwNy43MDMsInN1YiI6IjY4MDY3MDliYzVjODAzNWZiMDhhMmU2OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.hWl4LxDBScM60E1k2q0znLjE1ZZkIzij-ZYW_EiLqc8",
    },
  };

  const endpoint =
    filter === "discover"
      ? "https://api.themoviedb.org/3/discover/movie"
      : `https://api.themoviedb.org/3/movie/${filter}`;

  const response = await fetch(
    `${endpoint}?include_adult=false&include_video=false&language=en-US&page=1`,
    options
  );
  const data = await response.json();
  return data;
}
