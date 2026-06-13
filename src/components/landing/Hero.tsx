/**
 * Hero Component
 * Landing section with branding and value proposition
 */

import { ChefHat, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 py-20 sm:py-28 text-center">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <ChefHat className="w-16 h-16 sm:w-20 sm:h-20" aria-hidden="true" />
            <Sparkles
              className="w-6 h-6 absolute -top-2 -right-2 text-yellow-300 animate-pulse"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
          MealMind AI
        </h1>

        <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
          Your AI-powered daily meal planning assistant
        </p>

        <p className="text-base sm:text-lg text-blue-200 max-w-2xl mx-auto">
          Generate personalized breakfast, lunch, and dinner plans with grocery lists,
          budget optimization, and smart substitutions—all in seconds.
        </p>

        {/* Feature Pills */}
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
            🍳 Personalized Meals
          </div>
          <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
            🛒 Smart Grocery Lists
          </div>
          <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
            💰 Budget Optimized
          </div>
          <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
            🔄 Ingredient Substitutions
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 animate-bounce" aria-hidden="true">
          <svg
            className="w-6 h-6 mx-auto text-white/70"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}
