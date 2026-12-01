import StarRating from "./StarRating";

export default function MovieDetails({ movie, userRating, onRate, onClose }) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-800 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto flex flex-col md:flex-row"
      >
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full md:w-1/3 object-cover"
        />

        <div className="p-6 text-white flex-1">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold">{movie.title}</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white text-xl">
              ✕
            </button>
          </div>

          <p className="text-slate-400 mb-3">
            {movie.year || "N/A"} • {movie.genres.join(", ") || "Unknown"} • {movie.runtime}
          </p>

          <p className="mb-3">{movie.description}</p>
          <p className="mb-1">
            <span className="font-semibold">Director:</span> {movie.director}
          </p>
          <p className="mb-4">
            <span className="font-semibold">Cast:</span>{" "}
            {movie.cast.length > 0 ? movie.cast.join(", ") : "Loading..."}
          </p>

          <div className="mb-4">
            <p className="font-semibold">Average rating</p>
            <div className="flex items-center gap-2">
              <StarRating value={movie.rating} />
              <span>
                {movie.rating.toFixed(1)} ({movie.votes} votes)
              </span>
            </div>
          </div>

          <div>
            <p className="font-semibold">
              {userRating ? `Your rating: ${userRating}★` : "Rate this movie"}
            </p>
            <StarRating value={userRating} onRate={onRate} />
          </div>
        </div>
      </div>
    </div>
  );
}