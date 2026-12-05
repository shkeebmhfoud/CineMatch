import React from "react";
import MovieCardSkeleton from "./MovieSkeletonCard";

export default function MovieSkeletonBanner({ count = 8 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <MovieCardSkeleton key={index} />
      ))}
    </>
  );
}
