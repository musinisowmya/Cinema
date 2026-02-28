import "./App.css";
import Navbar from "./components/Navbar";
import Movie from "./components/Movie";
import Watchlist from "./components/Watchlist";
import Banner from "./components/Banner";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

function App() {
  const [watchlist, setWatchList] = useState([]);

  // Add OR Remove Movie from Watchlist
  const handleAddToWatchlist = (movieObj) => {
    const isAdded = watchlist.some((m) => m.id === movieObj.id);

    if (isAdded) {
      // Remove movie
      const filtered = watchlist.filter((m) => m.id !== movieObj.id);
      setWatchList(filtered);
    } else {
      // Add movie
      setWatchList([...watchlist, movieObj]);
    }
  };

  return (
    <BrowserRouter>
      <Navbar />

      <div className="pl-4 text-left">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner />
                <Movie
                  handleAddToWatchlist={handleAddToWatchlist}
                  watchlist={watchlist}
                />
              </>
            }
          />

          <Route
            path="/watchlist"
            element={
              <Watchlist
                watchlist={watchlist}
                setWatchList={setWatchList}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;