'use client';

/**
 * Meal Plan Form Component
 * Production-grade form with validation and accessibility
 * Razorpay Standard: Secure, validated, accessible
 */

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { mealPlanInputSchema } from '@/lib/validation';
import type { MealPlanInput } from '@/types/meal';
import { Loader2 } from 'lucide-react';

interface MealPlanFormProps {
  onGenerate: (input: MealPlanInput) => void;
  isLoading: boolean;
}

export function MealPlanForm({ onGenerate, isLoading }: MealPlanFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(mealPlanInputSchema),
    defaultValues: {
      diet: 'vegetarian' as const,
      budget: 500,
      cookTime: 30,
      people: 2,
    },
  });

  const budgetValue = watch('budget', 500);

  const onSubmit = (data: any) => {
    onGenerate(data as MealPlanInput);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-100"
      aria-label="Meal planning form"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Plan Your Meals
      </h2>

      <div className="space-y-6">
        {/* Name (Optional) */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Your Name <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            {...register('name')}
            type="text"
            id="name"
            placeholder="Enter your name"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            disabled={isLoading}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Diet Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Diet Preference <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['vegetarian', 'vegan', 'non-vegetarian'] as const).map((type) => (
              <label
                key={type}
                className={`
                  relative flex items-center justify-center px-4 py-3 rounded-lg border-2 cursor-pointer transition-all
                  ${
                    watch('diet') === type
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }
                  ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                <input
                  {...register('diet')}
                  type="radio"
                  value={type}
                  className="sr-only"
                  disabled={isLoading}
                />
                <span className="text-sm font-medium capitalize">
                  {type === 'non-vegetarian' ? 'Non-Veg' : type}
                </span>
              </label>
            ))}
          </div>
          {errors.diet && (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {errors.diet.message}
            </p>
          )}
        </div>

        {/* Budget Slider */}
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
            Budget <span className="text-red-500">*</span>
            <span className="ml-2 text-lg font-semibold text-blue-600">
              ₹{budgetValue}
            </span>
          </label>
          <input
            {...register('budget', { valueAsNumber: true })}
            type="range"
            id="budget"
            min="100"
            max="2000"
            step="50"
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            disabled={isLoading}
            aria-valuemin={100}
            aria-valuemax={2000}
            aria-valuenow={budgetValue}
            aria-describedby={errors.budget ? 'budget-error' : undefined}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>₹100</span>
            <span>₹2000</span>
          </div>
          {errors.budget && (
            <p id="budget-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.budget.message}
            </p>
          )}
        </div>

        {/* Cooking Time */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Cooking Time per Meal <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {([15, 30, 60] as const).map((time) => (
              <label
                key={time}
                className={`
                  relative flex items-center justify-center px-4 py-3 rounded-lg border-2 cursor-pointer transition-all
                  ${
                    watch('cookTime') === time
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }
                  ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                <input
                  {...register('cookTime', { valueAsNumber: true })}
                  type="radio"
                  value={time}
                  className="sr-only"
                  disabled={isLoading}
                />
                <span className="text-sm font-medium">{time} min</span>
              </label>
            ))}
          </div>
          {errors.cookTime && (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {errors.cookTime.message}
            </p>
          )}
        </div>

        {/* Number of People */}
        <div>
          <label htmlFor="people" className="block text-sm font-medium text-gray-700 mb-2">
            Number of People <span className="text-red-500">*</span>
          </label>
          <select
            {...register('people', { valueAsNumber: true })}
            id="people"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            disabled={isLoading}
            aria-describedby={errors.people ? 'people-error' : undefined}
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Person' : 'People'}
              </option>
            ))}
          </select>
          {errors.people && (
            <p id="people-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.people.message}
            </p>
          )}
        </div>

        {/* Health Goal (Optional) */}
        <div>
          <label htmlFor="healthGoal" className="block text-sm font-medium text-gray-700 mb-2">
            Health Goal <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <select
            {...register('healthGoal')}
            id="healthGoal"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            disabled={isLoading}
          >
            <option value="">Select a goal</option>
            <option value="weight-loss">Weight Loss</option>
            <option value="muscle-gain">Muscle Gain</option>
            <option value="balanced">Balanced Nutrition</option>
            <option value="high-protein">High Protein</option>
          </select>
        </div>

        {/* Cuisine Preference (Optional) */}
        <div>
          <label htmlFor="cuisine" className="block text-sm font-medium text-gray-700 mb-2">
            Cuisine Preference <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <select
            {...register('cuisine')}
            id="cuisine"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            disabled={isLoading}
          >
            <option value="">Any Cuisine</option>
            <option value="indian">Indian</option>
            <option value="italian">Italian</option>
            <option value="chinese">Chinese</option>
            <option value="mexican">Mexican</option>
            <option value="mediterranean">Mediterranean</option>
          </select>
        </div>

        {/* Allergies */}
        <div>
          <label htmlFor="allergies" className="block text-sm font-medium text-gray-700 mb-2">
            Allergies or Restrictions <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <textarea
            {...register('allergies')}
            id="allergies"
            rows={3}
            placeholder="e.g., nuts, gluten, lactose..."
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            disabled={isLoading}
            aria-describedby={errors.allergies ? 'allergies-error' : undefined}
          />
          {errors.allergies && (
            <p id="allergies-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.allergies.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
          aria-label={isLoading ? 'Generating meal plan' : 'Generate meal plan'}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <Loader2 className="animate-spin mr-2" size={20} aria-hidden="true" />
              Generating Your Plan...
            </span>
          ) : (
            'Generate Meal Plan'
          )}
        </button>
      </div>
    </form>
  );
}
