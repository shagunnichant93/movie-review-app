const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
const API_KEY = import.meta.env.VITE_TMDB_KEY;

// One helper that every request goes through
async function request(path, params = {}) {
  const query = new URLSearchParams({
    api_key: API_KEY,
    language: "en-US",
    ...params,
  });
  const res = await fetch(`${BASE_URL}${path}?${query}`);
  if (!res.ok) throw new Error("TMDB request failed: " + res.status);
  return res.json();
}

// Turns a TMDB movie into the shape our components already use
export function formatMovie(m, genreMap) {
  return {
    id: m.id,
    title: m.title,
    year: m.release_date ? Number(m.release_date.slice(0, 4)) : null,
    genres: (m.genre_ids || []).map((id) => genreMap[id]).filter(Boolean),
    rating: m.vote_average / 2, // 10-point scale -> 5 stars
    votes: m.vote_count,
    poster: m.poster_path
      ? IMAGE_URL + m.poster_path
      : "https://placehold.co/300x450/1e293b/ffffff?text=No+Poster",
    description: m.overview || "No description available.",
  };
}

// { 28: "Action", 12: "Adventure", ... }
export async function getGenres() {
  const data = await request("/genre/movie/list");
  const map = {};
  data.genres.forEach((g) => (map[g.id] = g.name));
  return map;
}

// 3 pages x 20 = 60 popular movies
export async function getPopularMovies() {
  const pages = await Promise.all(
    [1, 2, 3].map((page) => request("/movie/popular", { page }))
  );
  return pages.flatMap((p) => p.results);
}

export async function searchMovies(query) {
  const data = await request("/search/movie", { query });
  return data.results;
}

// Includes cast and crew in the same call
export function getMovieDetails(id) {
  return request(`/movie/${id}`, { append_to_response: "credits" });
}