import React from "react";

function SkeletonBlock({ className = "" }) {
  return (
    <div
      className={`animate-shimmer bg-surface-container-high ${className}`}
      aria-hidden="true"
    />
  );
}

export default SkeletonBlock;
