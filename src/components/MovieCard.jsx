import React, { useContext } from "react";
import { WatchlistContext } from "../app/providers";
import { dateFormattor, pathConnector } from "../utils";
import { getMovieGenres } from "../features";
import toast from "react-hot-toast";

const MovieCard = ({ movie }) => {
  const {
    isAdded: checkWatchlist,
    addToWatchlist,
    removeFromWatchlist,
  } = useContext(WatchlistContext);
  const [isAdded, setIsAdded] = useState(checkWatchlist(movie?.id));

  const watchlistButtonHandler = (state) => {
    if (state === "add") {
      addToWatchlist(movie);
      setIsAdded(true);
      toast.success("Selected movie added to your watchlist successfuly.");
    } else {
      removeFromWatchlist(movie?.id);
      setIsAdded(false);
      toast.success("Selected movie removed to your watchlist successfuly.");
    }
  };

  

  return (
    <div
      key={movie?.id}
      className="movie-card min-w-[210px] w-[210px] sm:min-w-[230px] sm:w-[230px] flex-shrink-0 group cursor-pointer">
      <div className="aspect-[2/3] w-full rounded-2xl bg-surface-container-high relative overflow-hidden transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_12px_32px_rgba(56,189,248,0.2)]">
        <img
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={pathConnector(movie?.poster_path)}
          alt={movie?.original_title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-90"></div>
        {movie?.adult && (
          <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-surface-container-lowest/80 backdrop-blur-md text-primary font-metric-badge text-metric-badge">
            +18
          </div>
        )}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md shadow">
          <span
            className="material-symbols-outlined text-secondary text-[14px]"
            style={{ fontVariationSettings: '"FILL" 1' }}>
            star
          </span>
          <span className="font-metric-badge text-metric-badge text-on-surface">
            {movie?.vote_average?.toFixed(1)}
          </span>
        </div>
        <button
          aria-label={`Add ${movie.title} to Watchlist`}
          onClick={() =>
            isAdded
              ? watchlistButtonHandler("del")
              : watchlistButtonHandler("add")
          }
          className={`absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 shadow-lg ${
            isAdded
              ? "bg-primary text-on-primary"
              : "bg-surface-container-high/90 hover:bg-primary-container text-on-surface hover:text-on-primary-container"
          }`}
          type="button">
          <span className="material-symbols-outlined text-[20px]">
            {isAdded ? "check" : "add"}
          </span>
        </button>
      </div>
      <div className="mt-space-sm px-1">
        <h3 className="font-headline-sm text-headline-sm text-on-surface truncate group-hover:text-primary transition-colors">
          {movie?.title}
        </h3>
        <p className="font-body-sm text-body-sm text-outline flex flex-column justify-content-start gap-1">
          <span>{getMovieGenres(movie?.genre_ids)}</span>
          <span className="text-outline/70">
            {dateFormattor(movie?.release_date)}
          </span>
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
