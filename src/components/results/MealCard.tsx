/**
 * Meal Card Component
 * Displays individual meal details
 */

import { Clock, DollarSign, Flame } from 'lucide-react';
import type { Meal } from '@/types/meal';
import { formatCurrency, formatDuration } from '@/lib/utils';

interface MealCardProps {
  meal: Meal;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner';
}

export function MealCard({ meal, mealType }: MealCardProps) {
  const getMealEmoji = () => {
    switch (mealType) {
      case 'Breakfast':
        return '🍳';
      case 'Lunch':
        return '🍱';
      case 'Dinner':
        return '🍽️';
    }
  };

  return (
    <article
      className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
      aria-label={`${mealType} meal card`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{mealType}</h3>
          <span className="text-2xl" aria-hidden="true">
            {getMealEmoji()}
          </span>
        </div>
        <p className="text-sm text-blue-100 mt-1">{meal.name}</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 border-b border-gray-100">
        <div className="text-center">
          <div className="flex items-center justify-center text-orange-500 mb-1">
            <Flame size={16} aria-hidden="true" />
          </div>
          <div className="text-lg font-bold text-gray-900">{meal.calories}</div>
          <div className="text-xs text-gray-500">kcal</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center text-green-500 mb-1">
            <DollarSign size={16} aria-hidden="true" />
          </div>
          <div className="text-lg font-bold text-gray-900">
            {formatCurrency(meal.estimatedCost)}
          </div>
          <div className="text-xs text-gray-500">cost</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center text-blue-500 mb-1">
            <Clock size={16} aria-hidden="true" />
          </div>
          <div className="text-lg font-bold text-gray-900">
            {formatDuration(meal.cookTime)}
          </div>
          <div className="text-xs text-gray-500">time</div>
        </div>
      </div>

      {/* Macros (if available) */}
      {(meal.protein || meal.carbs || meal.fat) && (
        <div className="px-4 py-3 bg-blue-50/50 border-b border-gray-100">
          <div className="flex justify-around text-xs">
            {meal.protein && (
              <div className="text-center">
                <div className="font-semibold text-gray-900">{meal.protein}</div>
                <div className="text-gray-500">Protein</div>
              </div>
            )}
            {meal.carbs && (
              <div className="text-center">
                <div className="font-semibold text-gray-900">{meal.carbs}</div>
                <div className="text-gray-500">Carbs</div>
              </div>
            )}
            {meal.fat && (
              <div className="text-center">
                <div className="font-semibold text-gray-900">{meal.fat}</div>
                <div className="text-gray-500">Fat</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Ingredients */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Ingredients</h4>
          <ul className="space-y-1" role="list">
            {meal.ingredients.map((ingredient, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start">
                <span className="text-blue-500 mr-2" aria-hidden="true">
                  •
                </span>
                <span>{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Cooking Steps</h4>
          <ol className="space-y-2" role="list">
            {meal.steps.map((step, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold mr-2 flex-shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}
