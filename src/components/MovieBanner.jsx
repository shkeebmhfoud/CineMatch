import React, { useRef } from "react";
import MovieCard from "./MovieCard";
import MovieSkeletonBanner from "./MovieSkeletonBanner";

const MovieBanner = ({
  headerTitle,
  headerIcon,
  desc,
  moviesData,
  isLoading,
}) => {
  const bannerRef = useRef(null);

  const scrollShelf = (offset) => {
    if (bannerRef.current) {
      bannerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="space-y-space-md relative">
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-secondary font-headline-lg text-headline-lg">
              {headerIcon}
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              {headerTitle}
            </h2>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {desc}
          </p>
        </div>
        <div className="flex items-center gap-space-xs">
          <button
            aria-label="Previous"
            className="p-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer shadow-sm"
            onClick={() => scrollShelf(-320)}
            type="button">
            <span className="material-symbols-outlined text-[20px]">
              chevron_left
            </span>
          </button>
          <button
            aria-label="Next"
            className="p-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer shadow-sm"
            onClick={() => scrollShelf(320)}
            type="button">
            <span className="material-symbols-outlined text-[20px]">
              chevron_right
            </span>
          </button>
        </div>
      </div>

      <div
        className="flex gap-space-md overflow-x-auto scroll-smooth scrollbar-none pb-4 pt-1 -mx-2 px-2"
        ref={bannerRef}>
        {isLoading && !moviesData ? (
          <MovieSkeletonBanner />
        ) : (
          moviesData?.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        )}
      </div>
    </section>
  );
};

export default MovieBanner;
