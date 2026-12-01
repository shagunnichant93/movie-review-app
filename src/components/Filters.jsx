export default function Filters({
  genres, years,
  genre, setGenre,
  year, setYear,
  minRating, setMinRating,
}) {
  const selectStyle = "p-3 rounded-lg bg-slate-800 text-white outline-none";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <select value={genre} onChange={(e) => setGenre(e.target.value)} className={selectStyle}>
        <option value="All">All Genres</option>
        {genres.map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <select value={year} onChange={(e) => setYear(e.target.value)} className={selectStyle}>
        <option value="All">All Years</option>
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>

      <select
        value={minRating}
        onChange={(e) => setMinRating(Number(e.target.value))}
        className={selectStyle}
      >
        <option value={0}>Any Rating</option>
<option value={2}>2★ and up</option>
<option value={3}>3★ and up</option>
<option value={3.5}>3.5★ and up</option>
<option value={4}>4★ and up</option>
      </select>
    </div>
  );
}