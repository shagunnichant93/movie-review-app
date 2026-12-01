import { useState, useEffect } from "react";
import MovieCard from "./components/MovieCard";
import Filters from "./components/Filters";
import MovieDetails from "./components/MovieDetails";
import {
  getGenres,
  getPopularMovies,
  searchMovies,
  getMovieDetails,
  formatMovie,
} from "./api/tmdb";

export default function App() {
  const [rawMovies, setRawMovies] = useState([]); // movies exactly as TMDB sends them
  const [genreMap, setGenreMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [year, setYear] = useState("All");
  const [minRating, setMinRating] = useState(0);

  const [selectedId, setSelectedId] = useState(null);
  const [details, setDetails] = useState(null); // cast, director, runtime
  const [userRatings, setUserRatings] = useState({});

  // 1. Load the genre names once, when the app starts
  useEffect(() => {
    getGenres().then(setGenreMap).catch(() => {});
  }, []);

  // 2. Load movies at the start, and again whenever the search text changes
  //    The 500ms timer waits until the user stops typing.
  useEffect(() => {
    setLoading(true);
    setError("");

    const timer = setTimeout(async () => {
      try {
        const results = search.trim()
          ? await searchMovies(search)
          : await getPopularMovies();
        setRawMovies(results);
      } catch (err) {
        setError("Could not load movies. Check your API key and internet.");
      }
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer); // cancel the old timer on each keystroke
  }, [search]);

  // 3. When a movie is clicked, fetch its full details
  useEffect(() => {
    setDetails(null);
    if (!selectedId) return;
    getMovieDetails(selectedId)
      .then(setDetails)
      .catch(() => {});
  }, [selectedId]);

  // Convert TMDB format -> our format
  const movies = rawMovies.map((m) => formatMovie(m, genreMap));

  // Dropdown options built from the data
  const genres = Object.values(genreMap);
  const years = [...new Set(movies.map((m) => m.year).filter(Boolean))].sort(
    (a, b) => b - a
  );

  // Mix the user's rating into the average
  const withAverage = movies.map((movie) => {
    const mine = userRatings[movie.id];
    if (!mine) return movie;
    const total = movie.rating * movie.votes + mine;
    return { ...movie, rating: total / (movie.votes + 1), votes: movie.votes + 1 };
  });

  const filteredMovies = withAverage.filter(
    (movie) =>
      (genre === "All" || movie.genres.includes(genre)) &&
      (year === "All" || movie.year === Number(year)) &&
      movie.rating >= minRating
  );

  // Combine the card data with the extra details for the popup
  const selectedBase = withAverage.find((m) => m.id === selectedId);
  const selectedMovie = selectedBase && {
    ...selectedBase,
    runtime: details ? `${details.runtime} min` : "Loading...",
    director:
      details?.credits.crew.find((p) => p.job === "Director")?.name ||
      (details ? "Unknown" : "Loading..."),
    cast: details ? details.credits.cast.slice(0, 5).map((p) => p.name) : [],
  };

  function handleRate(movieId, stars) {
    setUserRatings({ ...userRatings, [movieId]: stars });
  }

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <h1 className="text-3xl font-bold text-white text-center mb-6">
        🎬 Movie Review
      </h1>

      <input
        type="text"
        placeholder="Search movies by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-lg bg-slate-800 text-white mb-4 outline-none"
      />

      <Filters
        genres={genres}
        years={years}
        genre={genre}
        setGenre={setGenre}
        year={year}
        setYear={setYear}
        minRating={minRating}
        setMinRating={setMinRating}
      />

      {loading && <p className="text-center text-slate-400">Loading movies...</p>}
      {error && <p className="text-center text-red-400">{error}</p>}
      {!loading && !error && filteredMovies.length === 0 && (
        <p className="text-center text-slate-400">No movies found.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={() => setSelectedId(movie.id)}
          />
        ))}
      </div>

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          userRating={userRatings[selectedMovie.id]}
          onRate={(stars) => handleRate(selectedMovie.id, stars)}
          onClose={() => setSelectedId(null)}
        />
      )}

      <p className="text-center text-slate-500 text-xs mt-10">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </div>
  );
}