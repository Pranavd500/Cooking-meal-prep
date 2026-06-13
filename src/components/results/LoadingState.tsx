/**
 * Loading State Component
 * Beautiful loading animation with skeleton cards
 */

import { Loader2 } from 'lucide-react';

export function LoadingState() {
  return (
    <div className="space-y-8" role="status" aria-live="polite" aria-label="Generating meal plan">
      {/* Loading Header */}
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <Loader2
            className="w-12 h-12 text-blue-600 animate-spin"
            aria-hidden="true"
          />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Creating Your Meal Plan
        </h2>
        <p className="text-gray-600">
          Our AI is analyzing your preferences and generating the perfect meals...
        </p>
      </div>

      {/* Skeleton Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden animate-pulse"
            aria-hidden="true"
          >
            {/* Header Skeleton */}
            <div className="bg-gray-200 h-24" />

            {/* Content Skeleton */}
            <div className="p-4 space-y-4">
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded" />
                <div className="h-3 bg-gray-200 rounded" />
                <div className="h-3 bg-gray-200 rounded w-5/6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Messages */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 text-sm text-gray-600">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
          <span>Analyzing your dietary preferences</span>
        </div>
      </div>
    </div>
  );
}
