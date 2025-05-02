// Fetch movie details by ID from TMDB API
export async function fetchMovieById(movieId) {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMGNjZTg2NDE4MDliZTQ1MjQwMzg0NjZkZjAxNThkZSIsIm5iZiI6MTc0NTI1MjUwNy43MDMsInN1YiI6IjY4MDY3MDliYzVjODAzNWZiMDhhMmU2OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.hWl4LxDBScM60E1k2q0znLjE1ZZkIzij-ZYW_EiLqc8",
    },
  };

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}`,
      options
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch movie with ID: ${movieId}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error; // Re-throw the error to handle it in the calling function
  }
}
