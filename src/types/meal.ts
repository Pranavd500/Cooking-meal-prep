/**
 * Type definitions for MealMind AI
 * Production-grade type safety for meal planning system
 */

export type DietType = 'vegetarian' | 'vegan' | 'non-vegetarian';
export type CookingTime = 15 | 30 | 60;
export type HealthGoal = 'weight-loss' | 'muscle-gain' | 'balanced' | 'high-protein';
export type CuisinePreference = 'indian' | 'italian' | 'chinese' | 'mexican' | 'mediterranean';

/**
 * User input for meal plan generation
 */
export interface MealPlanInput {
  name?: string;
  diet: DietType;
  budget: number;
  cookTime: CookingTime;
  people: number;
  healthGoal?: HealthGoal;
  allergies?: string;
  cuisine?: CuisinePreference;
}

/**
 * Individual meal details
 */
export interface Meal {
  name: string;
  ingredients: string[];
  steps: string[];
  calories: number;
  estimatedCost: number;
  cookTime: number;
  protein?: string;
  carbs?: string;
  fat?: string;
}

/**
 * Grocery list item
 */
export interface GroceryItem {
  item: string;
  quantity: string;
  estimatedCost: number;
  category?: string;
}

/**
 * Ingredient substitution
 */
export interface Substitution {
  ingredient: string;
  alternatives: string[];
  reason?: string;
}

/**
 * Budget analysis
 */
export interface BudgetAnalysis {
  totalCost: number;
  withinBudget: boolean;
  remaining: number;
  status: 'Within Budget' | 'Over Budget' | 'At Budget';
  breakdown?: {
    breakfast: number;
    lunch: number;
    dinner: number;
  };
}

/**
 * Nutrition summary
 */
export interface NutritionSummary {
  totalCalories: number;
  totalProtein: string;
  totalCarbs: string;
  totalFat: string;
  mealsBalance: 'Excellent' | 'Good' | 'Fair' | 'Needs Improvement';
}

/**
 * Complete meal plan response from AI
 */
export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  groceryList: GroceryItem[];
  substitutions: Substitution[];
  budgetAnalysis: BudgetAnalysis;
  nutritionSummary: NutritionSummary;
  tips: string[];
  planSummary?: PlanSummary;
}

/**
 * Plan summary with decision support metrics
 */
export interface PlanSummary {
  budgetScore: number; // 1-5
  nutritionScore: number; // 1-5
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeRequired: number; // in minutes
  wasteScore: 'Low' | 'Medium' | 'High';
  description: string;
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
  };
}

/**
 * Loading states
 */
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

/**
 * Form validation errors
 */
export interface FormErrors {
  [key: string]: string | undefined;
}
