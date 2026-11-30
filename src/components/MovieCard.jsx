export default function MovieCard({ movie }) {
  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition cursor-pointer">
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-72 object-cover"
      />
      <div className="p-3">
        <h2 className="text-lg font-semibold text-white">{movie.title}</h2>
        <p className="text-sm text-slate-400">
          {movie.year} • {movie.genre}
        </p>
      </div>
    </div>
  );
}