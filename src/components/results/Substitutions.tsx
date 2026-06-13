/**
 * Substitutions Component
 * Displays ingredient alternatives
 */

import { RefreshCw } from 'lucide-react';
import type { Substitution } from '@/types/meal';

interface SubstitutionsProps {
  substitutions: Substitution[];
}

export function Substitutions({ substitutions }: SubstitutionsProps) {
  if (!substitutions || substitutions.length === 0) {
    return null;
  }

  return (
    <section
      className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
      aria-labelledby="substitutions-heading"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-4">
        <div className="flex items-center">
          <RefreshCw className="mr-2" size={20} aria-hidden="true" />
          <h3 id="substitutions-heading" className="text-lg font-semibold">
            Ingredient Substitutions
          </h3>
        </div>
        <p className="text-sm text-orange-100 mt-1">
          Budget-friendly and accessible alternatives
        </p>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {substitutions.map((substitution, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-4 border border-orange-100"
            >
              {/* Original Ingredient */}
              <div className="mb-3">
                <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                  Instead of
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {substitution.ingredient}
                </div>
              </div>

              {/* Alternatives */}
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">
                  Try these
                </div>
                <div className="space-y-2">
                  {substitution.alternatives.map((alternative, altIndex) => (
                    <div
                      key={altIndex}
                      className="flex items-center text-sm text-gray-700"
                    >
                      <svg
                        className="w-4 h-4 mr-2 text-orange-500 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                      <span>{alternative}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reason (if available) */}
              {substitution.reason && (
                <div className="mt-3 pt-3 border-t border-orange-200">
                  <p className="text-xs text-gray-600 italic">
                    {substitution.reason}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
