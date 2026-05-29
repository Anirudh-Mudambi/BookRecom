/**
 * LoadingSkeleton – Shimmer loading placeholder for book cards.
 */

import React from 'react';

export default function LoadingSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl overflow-hidden bg-dark-900/60 border border-white/5">
          <div className="h-48 shimmer" />
          <div className="p-4 space-y-3">
            <div className="h-4 w-3/4 rounded shimmer" />
            <div className="h-3 w-1/2 rounded shimmer" />
            <div className="flex gap-2">
              <div className="h-5 w-16 rounded-full shimmer" />
              <div className="h-5 w-14 rounded-full shimmer" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
