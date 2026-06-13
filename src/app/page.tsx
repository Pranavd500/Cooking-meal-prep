'use client';

/**
 * Main Application Page
 * Production-grade meal planning interface
 * Razorpay Standard: Accessible, responsive, performant
 */

import { useState } from 'react';
import { Hero } from '@/components/landing/Hero';
import { MealPlanForm } from '@/components/form/MealPlanForm';
import { MealCard } from '@/components/results/MealCard';
import { GroceryList } from '@/components/results/GroceryList';
import { BudgetAnalysis } from '@/components/results/BudgetAnalysis';
import { Substitutions } from '@/components/results/Substitutions';
import { PlanSummary } from '@/components/results/PlanSummary';
import { LoadingState } from '@/components/results/LoadingState';
import type { MealPlan, MealPlanInput, LoadingState as LoadingStateType } from '@/types/meal';

export default function Home() {
  const [loadingState, setLoadingState] = useState<LoadingStateType>('idle');
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handle meal plan generation
   */
  const handleGenerate = async (input: MealPlanInput) => {
    setLoadingState('loading');
    setError(null);
    setMealPlan(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error?.message || 'Failed to generate meal plan');
      }

      setMealPlan(data.data);
      setLoadingState('success');

      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    } catch (err) {
      console.error('Generation error:', err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setLoadingState('error');
    }
  };

  /**
   * Reset to initial state
   */
  const handleReset = () => {
    setLoadingState('idle');
    setMealPlan(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <Hero />

      {/* Form Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <MealPlanForm
            onGenerate={handleGenerate}
            isLoading={loadingState === 'loading'}
          />
        </div>
      </section>

      {/* Loading State */}
      {loadingState === 'loading' && (
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <LoadingState />
          </div>
        </section>
      )}

      {/* Error State */}
      {loadingState === 'error' && error && (
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div
              className="bg-red-50 border border-red-200 rounded-lg p-6 text-center"
              role="alert"
              aria-live="assertive"
            >
              <h3 className="text-lg font-semibold text-red-900 mb-2">
                Generation Failed
              </h3>
              <p className="text-red-700 mb-4">{error}</p>
              <button
                onClick={handleReset}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                aria-label="Try again"
              >
                Try Again
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Results Section */}
      {loadingState === 'success' && mealPlan && (
        <section id="results" className="py-12 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Your Personalized Meal Plan
              </h2>
              <p className="text-gray-600">
                Here's your custom meal plan optimized for your preferences and budget
              </p>
              <button
                onClick={handleReset}
                className="mt-4 px-6 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="Generate new plan"
              >
                Generate New Plan
              </button>
            </div>

            {/* Plan Summary (Decision Support) */}
            {mealPlan.planSummary && (
              <div className="mb-12">
                <PlanSummary summary={mealPlan.planSummary} />
              </div>
            )}

            {/* Meal Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <MealCard meal={mealPlan.breakfast} mealType="Breakfast" />
              <MealCard meal={mealPlan.lunch} mealType="Lunch" />
              <MealCard meal={mealPlan.dinner} mealType="Dinner" />
            </div>

            {/* Secondary Information Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              <GroceryList items={mealPlan.groceryList} />
              <BudgetAnalysis analysis={mealPlan.budgetAnalysis} />
            </div>

            {/* Substitutions */}
            {mealPlan.substitutions && mealPlan.substitutions.length > 0 && (
              <div className="mb-12">
                <Substitutions substitutions={mealPlan.substitutions} />
              </div>
            )}

            {/* Nutrition Summary */}
            {mealPlan.nutritionSummary && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-12 border border-blue-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Nutrition Summary
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {mealPlan.nutritionSummary.totalCalories}
                    </div>
                    <div className="text-sm text-gray-600">Total Calories</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {mealPlan.nutritionSummary.totalProtein}
                    </div>
                    <div className="text-sm text-gray-600">Protein</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {mealPlan.nutritionSummary.totalCarbs}
                    </div>
                    <div className="text-sm text-gray-600">Carbs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {mealPlan.nutritionSummary.totalFat}
                    </div>
                    <div className="text-sm text-gray-600">Fat</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {mealPlan.nutritionSummary.mealsBalance}
                    </div>
                    <div className="text-sm text-gray-600">Balance</div>
                  </div>
                </div>
              </div>
            )}

            {/* Tips */}
            {mealPlan.tips && mealPlan.tips.length > 0 && (
              <div className="bg-green-50 rounded-lg p-6 border border-green-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  💡 Helpful Tips
                </h3>
                <ul className="space-y-2">
                  {mealPlan.tips.map((tip, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} MealMind AI. Built with Next.js and Google Gemini.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Meal plans are AI-generated suggestions. Always consider your dietary needs and consult healthcare professionals.
          </p>
        </div>
      </footer>
    </main>
  );
}
