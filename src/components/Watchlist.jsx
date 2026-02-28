import React, { useState } from "react";

function Watchlist({ watchlist, setWatchList }) {
  const [search, setSearch] = useState("");

  const handleDelete = (movieObj) => {
    const filtered = watchlist.filter((m) => m.id !== movieObj.id);
    setWatchList(filtered);
  };

  return (
    <div className="p-5">
      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 my-6">
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
          Action
        </button>
        <button className="bg-gray-400 text-white px-4 py-2 rounded-lg">
          Comedy
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex justify-center my-4">
        <input
          type="text"
          placeholder="Search Movies"
          className="border px-4 py-2 w-[300px] rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Poster</th>
              <th>Name</th>
              <th>Rating</th>
              <th>Popularity</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {watchlist
              .filter((movie) =>
                movie.title.toLowerCase().includes(search.toLowerCase())
              )
              .map((movie) => (
                <tr key={movie.id} className="border-t">
                  <td className="p-2">
                    <img
                      className="w-[60px] rounded"
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                    />
                  </td>

                  <td>{movie.title}</td>
                  <td>{movie.vote_average}</td>
                  <td>{movie.popularity}</td>

                  <td>
                    <button
                      onClick={() => handleDelete(movie)}
                      className="text-red-500 font-bold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Watchlist;