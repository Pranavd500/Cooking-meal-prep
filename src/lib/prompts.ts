/**
 * Prompt engineering for Gemini AI
 * Critical: Structured output enforcement
 * Razorpay Standard: Deterministic AI responses
 */

import type { MealPlanInput } from '@/types/meal';
import { sanitizeString } from './validation';

/**
 * Generate system prompt for meal planning
 * Enforces strict JSON output schema
 */
export function generateMealPlanPrompt(input: MealPlanInput): string {
  const {
    diet,
    budget,
    cookTime,
    people,
    healthGoal,
    allergies,
    cuisine,
  } = input;

  // Sanitize user inputs before injection into prompt
  const sanitizedAllergies = allergies ? sanitizeString(allergies) : 'None';
  const cuisineText = cuisine ? `Preferred cuisine: ${cuisine}` : 'Any cuisine is acceptable';
  const healthGoalText = healthGoal
    ? `Health goal: ${healthGoal.replace('-', ' ')}`
    : 'Balanced nutrition';

  return `You are an expert nutritionist and meal planning assistant with deep knowledge of Indian and international cuisines, nutrition science, and budget-conscious cooking.

**CRITICAL INSTRUCTIONS:**
1. You MUST return ONLY valid JSON. No markdown, no explanations, no text outside JSON.
2. The JSON MUST exactly match the schema provided below.
3. All costs must be in Indian Rupees (₹).
4. Respect ALL constraints strictly.

**USER CONSTRAINTS:**
- Diet type: ${diet}
- Total budget: ₹${budget}
- Cooking time per meal: Maximum ${cookTime} minutes
- Number of people: ${people}
- ${healthGoalText}
- ${cuisineText}
- Allergies/Restrictions: ${sanitizedAllergies}

**REQUIREMENTS:**
1. Generate breakfast, lunch, and dinner plans
2. Each meal MUST stay within time constraint of ${cookTime} minutes
3. Total cost across all meals MUST NOT exceed ₹${budget}
4. All meals must be suitable for ${diet} diet
5. Avoid ingredients related to allergies: ${sanitizedAllergies}
6. Provide realistic ingredient quantities for ${people} ${people === 1 ? 'person' : 'people'}
7. Include practical cooking steps (maximum 5 steps per meal)
8. Optimize for ingredient reuse to minimize waste
9. Provide budget-friendly ingredient substitutions
10. Calculate accurate nutrition information

**EXPECTED JSON SCHEMA:**
{
  "breakfast": {
    "name": "string (dish name)",
    "ingredients": ["string (ingredient with quantity)"],
    "steps": ["string (cooking step, max 5 steps)"],
    "calories": number,
    "estimatedCost": number,
    "cookTime": number (in minutes),
    "protein": "string (e.g., '15g')",
    "carbs": "string (e.g., '45g')",
    "fat": "string (e.g., '8g')"
  },
  "lunch": {
    "name": "string",
    "ingredients": ["string"],
    "steps": ["string"],
    "calories": number,
    "estimatedCost": number,
    "cookTime": number,
    "protein": "string",
    "carbs": "string",
    "fat": "string"
  },
  "dinner": {
    "name": "string",
    "ingredients": ["string"],
    "steps": ["string"],
    "calories": number,
    "estimatedCost": number,
    "cookTime": number,
    "protein": "string",
    "carbs": "string",
    "fat": "string"
  },
  "groceryList": [
    {
      "item": "string (ingredient name)",
      "quantity": "string (e.g., '500g', '2 units')",
      "estimatedCost": number,
      "category": "string (e.g., 'Vegetables', 'Dairy', 'Grains')"
    }
  ],
  "substitutions": [
    {
      "ingredient": "string (original ingredient)",
      "alternatives": ["string (alternative 1)", "string (alternative 2)", "string (alternative 3)"],
      "reason": "string (why substitute - cost, availability, nutrition)"
    }
  ],
  "budgetAnalysis": {
    "totalCost": number,
    "withinBudget": boolean,
    "remaining": number,
    "status": "Within Budget" | "Over Budget" | "At Budget",
    "breakdown": {
      "breakfast": number,
      "lunch": number,
      "dinner": number
    }
  },
  "nutritionSummary": {
    "totalCalories": number,
    "totalProtein": "string (e.g., '75g')",
    "totalCarbs": "string (e.g., '250g')",
    "totalFat": "string (e.g., '60g')",
    "mealsBalance": "Excellent" | "Good" | "Fair" | "Needs Improvement"
  },
  "tips": [
    "string (practical tip 1)",
    "string (practical tip 2)",
    "string (practical tip 3)"
  ],
  "planSummary": {
    "budgetScore": number (1-5, how well it fits budget),
    "nutritionScore": number (1-5, nutritional quality),
    "difficulty": "Easy" | "Medium" | "Hard",
    "timeRequired": number (total cooking time in minutes),
    "wasteScore": "Low" | "Medium" | "High" (ingredient reuse efficiency),
    "description": "string (one sentence summary of the plan)"
  }
}

**IMPORTANT VALIDATION RULES:**
- budgetAnalysis.totalCost = breakfast.estimatedCost + lunch.estimatedCost + dinner.estimatedCost
- budgetAnalysis.remaining = ${budget} - totalCost
- budgetAnalysis.withinBudget = totalCost <= ${budget}
- All estimatedCost values must be realistic for Indian market prices
- groceryList must consolidate duplicate ingredients across meals
- Each meal's cookTime must be <= ${cookTime} minutes
- planSummary.timeRequired = breakfast.cookTime + lunch.cookTime + dinner.cookTime

**OUTPUT FORMAT:**
Return ONLY the JSON object. Do not wrap it in markdown code blocks. Do not add any explanatory text before or after the JSON.

Begin your response with the opening curly brace { and end with the closing curly brace }.`;
}

/**
 * Generate prompt for regenerating a single meal
 * Used when user wants to change just breakfast/lunch/dinner
 */
export function generateSingleMealPrompt(
  mealType: 'breakfast' | 'lunch' | 'dinner',
  input: MealPlanInput,
  existingMeals?: { breakfast?: number; lunch?: number; dinner?: number }
): string {
  const { diet, budget, cookTime, people, allergies } = input;
  const sanitizedAllergies = allergies ? sanitizeString(allergies) : 'None';

  // Calculate remaining budget
  let usedBudget = 0;
  if (existingMeals) {
    usedBudget =
      (existingMeals.breakfast || 0) +
      (existingMeals.lunch || 0) +
      (existingMeals.dinner || 0);
  }
  const remainingBudget = budget - usedBudget;

  return `Generate a single ${mealType} meal plan.

**CONSTRAINTS:**
- Diet: ${diet}
- Budget for this meal: ₹${remainingBudget}
- Cooking time: Maximum ${cookTime} minutes
- People: ${people}
- Allergies: ${sanitizedAllergies}

**RETURN ONLY JSON:**
{
  "name": "string",
  "ingredients": ["string"],
  "steps": ["string"],
  "calories": number,
  "estimatedCost": number,
  "cookTime": number,
  "protein": "string",
  "carbs": "string",
  "fat": "string"
}

No markdown, no explanations. JSON only.`;
}

/**
 * Fallback prompt if AI fails to follow instructions
 * Simplified version with stricter constraints
 */
export function generateFallbackPrompt(input: MealPlanInput): string {
  return `Generate meal plan JSON ONLY. No text. Schema:
{
  "breakfast": {"name":"","ingredients":[],"steps":[],"calories":0,"estimatedCost":0,"cookTime":0},
  "lunch": {"name":"","ingredients":[],"steps":[],"calories":0,"estimatedCost":0,"cookTime":0},
  "dinner": {"name":"","ingredients":[],"steps":[],"calories":0,"estimatedCost":0,"cookTime":0},
  "groceryList": [{"item":"","quantity":"","estimatedCost":0}],
  "substitutions": [{"ingredient":"","alternatives":[]}],
  "budgetAnalysis": {"totalCost":0,"withinBudget":true,"remaining":0,"status":"Within Budget"},
  "nutritionSummary": {"totalCalories":0,"totalProtein":"","totalCarbs":"","totalFat":"","mealsBalance":"Good"},
  "tips": []
}
Diet: ${input.diet}, Budget: ₹${input.budget}, People: ${input.people}, Time: ${input.cookTime}min`;
}
