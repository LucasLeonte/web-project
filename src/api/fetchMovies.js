// Fetch movies from TMDB API based on the provided filter
export async function fetchMovies(filter = "discover") {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMGNjZTg2NDE4MDliZTQ1MjQwMzg0NjZkZjAxNThkZSIsIm5iZiI6MTc0NTI1MjUwNy43MDMsInN1YiI6IjY4MDY3MDliYzVjODAzNWZiMDhhMmU2OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.hWl4LxDBScM60E1k2q0znLjE1ZZkIzij-ZYW_EiLqc8",
    },
  };

  // Determine the API endpoint based on the filter
  const endpoint =
    filter === "discover"
      ? "https://api.themoviedb.org/3/discover/movie"
      : `https://api.themoviedb.org/3/movie/${filter}`;

  try {
    const response = await fetch(
      `${endpoint}?include_adult=false&include_video=false&language=en-US&page=1`,
      options
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch movies with filter: ${filter}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw error; // Re-throw the error to handle it in the calling function
  }
}
