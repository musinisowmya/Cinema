import { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "./MovieCard";

const Movie = ({ handleAddToWatchlist, watchlist }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(
        "https://api.themoviedb.org/3/movie/popular?api_key=5b59a738d39887542985216cb8d21821&page=1"
      )
      .then(res => {
        setMovies(res.data.results);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold text-center m-5">
        Trending Movies
      </h2>

      <div className="flex flex-wrap justify-center">
        {movies.map(movieObj => (
          <MovieCard
            key={movieObj.id}
            movie={movieObj}
            handleAddToWatchlist={handleAddToWatchlist}
            watchlist={watchlist}
          />
        ))}
      </div>
    </div>
  );
};

export default Movie;