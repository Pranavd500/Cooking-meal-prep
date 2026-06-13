/**
 * Input validation schemas using Zod
 * Security: All user inputs MUST be validated
 * Razorpay Standard: Never trust client-side data
 */

import { z } from 'zod';

/**
 * Meal plan input validation schema
 * Enforces strict bounds and sanitizes inputs
 */
export const mealPlanInputSchema = z.object({
  name: z
    .string()
    .max(100, 'Name must be less than 100 characters')
    .optional()
    .transform((val) => val?.trim()),
  
  diet: z.enum(['vegetarian', 'vegan', 'non-vegetarian']),
  
  budget: z
    .number()
    .int()
    .min(100, 'Minimum budget is ₹100')
    .max(5000, 'Maximum budget is ₹5000'),
  
  cookTime: z
    .number()
    .refine((val) => [15, 30, 60].includes(val), {
      message: 'Cooking time must be 15, 30, or 60 minutes',
    })
    .transform((val) => val as 15 | 30 | 60),
  
  people: z
    .number()
    .int()
    .min(1, 'Minimum 1 person')
    .max(10, 'Maximum 10 people'),
  
  healthGoal: z
    .enum(['weight-loss', 'muscle-gain', 'balanced', 'high-protein'])
    .optional(),
  
  allergies: z
    .string()
    .max(500, 'Allergies description too long')
    .optional()
    .transform((val) => val?.trim()),
  
  cuisine: z
    .enum(['indian', 'italian', 'chinese', 'mexican', 'mediterranean'])
    .optional(),
});

/**
 * Type inference from schema
 */
export type MealPlanInputValidated = z.infer<typeof mealPlanInputSchema>;

/**
 * Validate and sanitize meal plan input
 * @throws ZodError if validation fails
 */
export function validateMealPlanInput(data: unknown): MealPlanInputValidated {
  return mealPlanInputSchema.parse(data);
}

/**
 * Safe validation that returns errors instead of throwing
 */
export function safeMealPlanValidation(data: unknown) {
  return mealPlanInputSchema.safeParse(data);
}

/**
 * Sanitize string inputs to prevent injection attacks
 * Additional layer beyond Zod validation
 */
export function sanitizeString(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/[{}]/g, '') // Remove curly braces that could affect JSON
    .trim();
}

/**
 * Validate API response structure from Gemini
 */
export const mealPlanResponseSchema = z.object({
  breakfast: z.object({
    name: z.string(),
    ingredients: z.array(z.string()),
    steps: z.array(z.string()),
    calories: z.number(),
    estimatedCost: z.number(),
    cookTime: z.number(),
    protein: z.string().optional(),
    carbs: z.string().optional(),
    fat: z.string().optional(),
  }),
  lunch: z.object({
    name: z.string(),
    ingredients: z.array(z.string()),
    steps: z.array(z.string()),
    calories: z.number(),
    estimatedCost: z.number(),
    cookTime: z.number(),
    protein: z.string().optional(),
    carbs: z.string().optional(),
    fat: z.string().optional(),
  }),
  dinner: z.object({
    name: z.string(),
    ingredients: z.array(z.string()),
    steps: z.array(z.string()),
    calories: z.number(),
    estimatedCost: z.number(),
    cookTime: z.number(),
    protein: z.string().optional(),
    carbs: z.string().optional(),
    fat: z.string().optional(),
  }),
  groceryList: z.array(
    z.object({
      item: z.string(),
      quantity: z.string(),
      estimatedCost: z.number(),
      category: z.string().optional(),
    })
  ),
  substitutions: z.array(
    z.object({
      ingredient: z.string(),
      alternatives: z.array(z.string()),
      reason: z.string().optional(),
    })
  ),
  budgetAnalysis: z.object({
    totalCost: z.number(),
    withinBudget: z.boolean(),
    remaining: z.number(),
    status: z.enum(['Within Budget', 'Over Budget', 'At Budget']),
    breakdown: z
      .object({
        breakfast: z.number(),
        lunch: z.number(),
        dinner: z.number(),
      })
      .optional(),
  }),
  nutritionSummary: z.object({
    totalCalories: z.number(),
    totalProtein: z.string(),
    totalCarbs: z.string(),
    totalFat: z.string(),
    mealsBalance: z.enum(['Excellent', 'Good', 'Fair', 'Needs Improvement']),
  }),
  tips: z.array(z.string()),
  planSummary: z
    .object({
      budgetScore: z.number().min(1).max(5),
      nutritionScore: z.number().min(1).max(5),
      difficulty: z.enum(['Easy', 'Medium', 'Hard']),
      timeRequired: z.number(),
      wasteScore: z.enum(['Low', 'Medium', 'High']),
      description: z.string(),
    })
    .optional(),
});

/**
 * Validate Gemini API response
 */
export function validateMealPlanResponse(data: unknown) {
  return mealPlanResponseSchema.parse(data);
}
