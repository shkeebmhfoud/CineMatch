import { useEffect, useState } from "react";
import WatchlistContext from "./WatchlistContext";

export default function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);

  const isAdded = (movieID) => {
    if (watchlist) {
      return watchlist.filter((entry) => entry?.movieDetails?.id === movieID)[0]
        ? true
        : false;
    }
  };

  const loadWatchlist = () => {
    const { watchlist } = localStorage;

    if (watchlist && typeof watchlist === "string") {
      const parsedWatchlist = JSON.parse(watchlist);

      return parsedWatchlist;
    }

    return [];
  };

  const numberOfMarkedMovies = () => {
    const watchlist = loadWatchlist();

    return watchlist.length;
  };

  const markAsWatched = (movieID) => {
    if (!movieID) {
      throw new Error("Null Value Error");
    }

    const watchlist = loadWatchlist();

    if (watchlist) {
      const selectedMovieIdx = watchlist.findIndex(
        (entry) => entry?.movieDetails?.id,
      );

      watchlist[selectedMovieIdx].isWatched = true;

      setWatchlist(watchlist);

      localStorage.setItem("watchlist", JSON.stringify(watchlist));
    }
  };

  const numberOfWatchedMovies = () => {
    const watchlist = loadWatchlist();

    if (watchlist) {
      return watchlist.filter((entry) => entry?.isWatched).length;
    }

    return 0;
  };

  const addToWatchlist = (movieDetails) => {
    const entry = {
      timestamp: new Date().toISOString(),
      movieDetails,
      isWatched: false,
    };

    const watchlist = loadWatchlist();
    if (watchlist) {
      const updatedWatchlist = [...watchlist, entry];

      setWatchlist(updatedWatchlist);

      localStorage.setItem("watchlist", JSON.stringify(updatedWatchlist));
    } else {
      localStorage.setItem("watchlist", JSON.stringify([entry]));
    }
  };

  const removeFromWatchlist = (movieID) => {
    if (!movieID) {
      throw new Error("Null Value Error");
    }
    const watchlist = loadWatchlist();

    if (watchlist) {
      const updatedWatchlist = watchlist?.filter(
        (entry) => entry?.movieDetails?.id !== movieID,
      );
      setWatchlist(updatedWatchlist);
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
    }
  };

  useEffect(() => {
    let flag = true;

    if (flag) {
      const watchlist = loadWatchlist();

      setWatchlist(watchlist);
    }
    return () => {
      flag = false;
    };
  }, []);

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        isAdded,
        removeFromWatchlist,
        addToWatchlist,
        markAsWatched,
        numberOfWatchedMovies,
        numberOfMarkedMovies,
      }}>
      {children}
    </WatchlistContext.Provider>
  );
}

// {
//     timestamp:Date,//added_date
//     movie_details:{},
//     isWathced : Boolean,
// }
