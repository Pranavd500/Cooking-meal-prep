/**
 * Plan Summary Component
 * Decision support metrics - The winning differentiator
 */

import { Award, BarChart3, Clock, Leaf } from 'lucide-react';
import type { PlanSummary as PlanSummaryType } from '@/types/meal';
import { getStarRating, formatDuration, getDifficultyColor } from '@/lib/utils';

interface PlanSummaryProps {
  summary: PlanSummaryType;
}

export function PlanSummary({ summary }: PlanSummaryProps) {
  const metrics = [
    {
      icon: Award,
      label: 'Budget Score',
      value: summary.budgetScore,
      stars: getStarRating(summary.budgetScore),
      color: 'text-green-600',
    },
    {
      icon: BarChart3,
      label: 'Nutrition Score',
      value: summary.nutritionScore,
      stars: getStarRating(summary.nutritionScore),
      color: 'text-blue-600',
    },
  ];

  return (
    <section
      className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl overflow-hidden text-white"
      aria-labelledby="plan-summary-heading"
    >
      <div className="p-6 sm:p-8">
        <h2 id="plan-summary-heading" className="text-2xl font-bold mb-2">
          📊 Plan Analysis
        </h2>
        <p className="text-blue-100 mb-6">{summary.description}</p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Budget Score */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <div className="flex items-center mb-2">
              <Award className="mr-2 text-yellow-300" size={20} aria-hidden="true" />
              <span className="text-sm font-medium">Budget Score</span>
            </div>
            <div className="text-2xl font-bold mb-1">
              {summary.budgetScore}/5
            </div>
            <div className="text-yellow-300 text-lg" aria-label={`${summary.budgetScore} out of 5 stars`}>
              {getStarRating(summary.budgetScore)}
            </div>
          </div>

          {/* Nutrition Score */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <div className="flex items-center mb-2">
              <BarChart3 className="mr-2 text-green-300" size={20} aria-hidden="true" />
              <span className="text-sm font-medium">Nutrition Score</span>
            </div>
            <div className="text-2xl font-bold mb-1">
              {summary.nutritionScore}/5
            </div>
            <div className="text-green-300 text-lg" aria-label={`${summary.nutritionScore} out of 5 stars`}>
              {getStarRating(summary.nutritionScore)}
            </div>
          </div>

          {/* Time Required */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <div className="flex items-center mb-2">
              <Clock className="mr-2 text-blue-300" size={20} aria-hidden="true" />
              <span className="text-sm font-medium">Time Required</span>
            </div>
            <div className="text-2xl font-bold mb-1">
              {formatDuration(summary.timeRequired)}
            </div>
            <div className="text-sm text-blue-100">Total cooking time</div>
          </div>

          {/* Waste Score */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <div className="flex items-center mb-2">
              <Leaf className="mr-2 text-emerald-300" size={20} aria-hidden="true" />
              <span className="text-sm font-medium">Waste Score</span>
            </div>
            <div className="text-2xl font-bold mb-1">{summary.wasteScore}</div>
            <div className="text-sm text-emerald-100">Ingredient reuse</div>
          </div>
        </div>

        {/* Difficulty Badge */}
        <div className="flex items-center justify-center gap-2">
          <span className="text-sm text-blue-100">Preparation Difficulty:</span>
          <span
            className={`px-4 py-2 rounded-full font-semibold ${getDifficultyColor(
              summary.difficulty
            )}`}
          >
            {summary.difficulty}
          </span>
        </div>
      </div>
    </section>
  );
}
