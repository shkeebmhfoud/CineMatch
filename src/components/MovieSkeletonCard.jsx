import React from "react";
import SkeletonBlock from "./SkeletonBlock";

export default function MovieCardSkeleton() {
  return (
    <article
      className="min-w-[210px] w-[210px] sm:min-w-[230px] sm:w-[230px] flex-shrink-0 relative rounded-xl bg-surface-container border border-outline-variant/30"
      role="status"
      aria-label="Loading movie card">
      {/* Poster Placeholder */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-surface-container-low">
        <SkeletonBlock className="h-full w-full rounded-none" />

        {/* Rating / Metric Badge Placeholder */}
        <div className="absolute top-space-sm right-space-sm h-6 w-12 rounded-full bg-surface-container-highest/90 animate-shimmer" />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-space-sm p-space-md">
        <div className="space-y-space-xs">
          {/* Movie Title */}
          <SkeletonBlock className="h-5 w-4/5 rounded" />
          <SkeletonBlock className="h-5 w-1/2 rounded" />
        </div>

        {/* Release Year & Runtime */}
        <div className="flex items-center gap-space-sm pt-space-xs">
          <SkeletonBlock className="h-3.5 w-12 rounded" />
          <SkeletonBlock className="h-3.5 w-1.5 rounded-full" />
          <SkeletonBlock className="h-3.5 w-16 rounded" />
        </div>

        {/* Genre Chips */}
        <div className="flex flex-wrap gap-space-xs pt-space-xs">
          <SkeletonBlock className="h-6 w-16 rounded-full" />
          <SkeletonBlock className="h-6 w-20 rounded-full" />
        </div>
      </div>
    </article>
  );
}
