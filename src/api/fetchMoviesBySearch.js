export async function fetchMoviesBySearch(query) {
  try {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMGNjZTg2NDE4MDliZTQ1MjQwMzg0NjZkZjAxNThkZSIsIm5iZiI6MTc0NTI1MjUwNy43MDMsInN1YiI6IjY4MDY3MDliYzVjODAzNWZiMDhhMmU2OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.hWl4LxDBScM60E1k2q0znLjE1ZZkIzij-ZYW_EiLqc8",
      },
    };

    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        query
      )}&include_adult=false&language=en-US&page=1`,
      options
    );
    return await response.json();
  } catch (error) {
    console.error("Error fetching search results:", error);
  }
}
