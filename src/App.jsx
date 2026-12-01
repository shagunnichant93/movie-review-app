import { useState } from "react";
import { movies } from "./data/movies";
import MovieCard from "./components/MovieCard";
import Filters from "./components/Filters";
import MovieDetails from "./components/MovieDetails";

const genres = [...new Set(movies.map((m) => m.genre))];
const years = [...new Set(movies.map((m) => m.year))].sort((a, b) => b - a);

export default function App() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [year, setYear] = useState("All");
  const [minRating, setMinRating] = useState(0);
  const [selectedId, setSelectedId] = useState(null); // which movie is open
  const [userRatings, setUserRatings] = useState({}); // e.g. { 1: 5, 3: 4 }

  // Mix the user's rating into the average
  const withAverage = movies.map((movie) => {
    const mine = userRatings[movie.id];
    if (!mine) return movie;
    const total = movie.rating * movie.votes + mine;
    return { ...movie, rating: total / (movie.votes + 1), votes: movie.votes + 1 };
  });

  const filteredMovies = withAverage.filter(
    (movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase()) &&
      (genre === "All" || movie.genre === genre) &&
      (year === "All" || movie.year === Number(year)) &&
      movie.rating >= minRating
  );

  const selectedMovie = withAverage.find((m) => m.id === selectedId);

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

      {filteredMovies.length === 0 && (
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
    </div>
  );
}