function MovieCard({ movie, handleAddToWatchlist, watchlist }) {
  const isAdded = watchlist.some(m => m.id === movie.id);

  return (
    <div className="w-[200px] m-3 relative hover:scale-105 duration-300">
      <img
        className="rounded-xl"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div
        onClick={() => handleAddToWatchlist(movie)}
        className="absolute top-2 right-2 text-xl bg-black/60 text-white px-2 py-1 rounded cursor-pointer"
      >
        {isAdded ? "❌" : "😍"}
      </div>

      <p className="text-center mt-2 font-semibold">
        {movie.title}
      </p>
    </div>
  );
}

export default MovieCard;