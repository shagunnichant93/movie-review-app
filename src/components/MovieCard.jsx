import StarRating from "./StarRating";

export default function MovieCard({ movie, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition cursor-pointer"
    >
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-72 object-cover"
      />
      <div className="p-3">
        <h2 className="text-lg font-semibold text-white">{movie.title}</h2>
        <p className="text-sm text-slate-400">
          {movie.year || "N/A"} • {movie.genres[0] || "Unknown"}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <StarRating value={movie.rating} />
          <span className="text-slate-300 text-sm">{movie.rating.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}