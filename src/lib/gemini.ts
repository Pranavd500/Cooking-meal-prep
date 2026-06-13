/**
 * Google Gemini AI Client
 * Production-grade AI integration with error handling
 * Razorpay Standard: Fail-safe, secure, monitored
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import type { MealPlan, MealPlanInput } from '@/types/meal';
import { generateMealPlanPrompt, generateFallbackPrompt } from './prompts';
import { validateMealPlanResponse } from './validation';

/**
 * Initialize Gemini AI client
 * Security: API key from environment variables only
 */
function initializeGemini() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY environment variable is not set. Please add it to .env.local'
    );
  }

  // Check if it's a newer format key (AQ.) - these require different authentication
  if (apiKey.startsWith('AQ.')) {
    console.warn('[Gemini] Detected AQ-format key. You may need to use the older AIza format for this SDK.');
    console.warn('[Gemini] Get an AIza-format key from: https://aistudio.google.com/app/apikey');
  }

  return new GoogleGenerativeAI(apiKey);
}

/**
 * Configuration for Gemini model
 */
const MODEL_CONFIG = {
  model: 'gemini-1.5-flash', // Fast and cost-effective
  generationConfig: {
    temperature: 0.7, // Balanced creativity and consistency
    topP: 0.9,
    topK: 40,
    maxOutputTokens: 4096,
  },
};

/**
 * Safety settings to prevent harmful content
 */
const SAFETY_SETTINGS = [
  {
    category: 'HARM_CATEGORY_HARASSMENT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_HATE_SPEECH',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
] as const;

/**
 * Parse JSON from AI response
 * Handles edge cases where AI might wrap JSON in markdown
 */
function parseAIResponse(text: string): unknown {
  // Remove markdown code blocks if present
  let cleaned = text.trim();
  
  // Remove ```json and ``` if present
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.slice(7);
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.slice(3);
  }
  
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.slice(0, -3);
  }
  
  cleaned = cleaned.trim();

  try {
    return JSON.parse(cleaned);
  } catch (error) {
    // Try to extract JSON from text
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error('Failed to parse AI response as JSON');
  }
}

/**
 * Generate meal plan using Gemini AI
 * @param input Validated user input
 * @returns Meal plan
 * @throws Error if generation fails
 */
export async function generateMealPlan(
  input: MealPlanInput
): Promise<MealPlan> {
  try {
    const genAI = initializeGemini();
    const model = genAI.getGenerativeModel({
      model: MODEL_CONFIG.model,
      generationConfig: MODEL_CONFIG.generationConfig,
      // @ts-ignore - Gemini SDK type issue
      safetySettings: SAFETY_SETTINGS,
    });

    // Generate primary prompt
    const prompt = generateMealPlanPrompt(input);

    console.log('[Gemini] Generating meal plan...');
    const startTime = Date.now();

    // Call Gemini API
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    const endTime = Date.now();
    console.log(`[Gemini] Response received in ${endTime - startTime}ms`);

    // Parse and validate response
    const parsed = parseAIResponse(text);
    const validated = validateMealPlanResponse(parsed);

    console.log('[Gemini] Response validated successfully');
    return validated as MealPlan;
  } catch (error) {
    console.error('[Gemini] Error generating meal plan:', error);

    // Attempt fallback with simpler prompt
    if (error instanceof Error && error.message.includes('parse')) {
      console.log('[Gemini] Attempting fallback generation...');
      return generateMealPlanFallback(input);
    }

    // Re-throw with user-friendly message
    throw new Error(
      'Failed to generate meal plan. Please try again or adjust your preferences.'
    );
  }
}

/**
 * Fallback meal generation with simplified prompt
 */
async function generateMealPlanFallback(
  input: MealPlanInput
): Promise<MealPlan> {
  try {
    const genAI = initializeGemini();
    const model = genAI.getGenerativeModel({
      model: MODEL_CONFIG.model,
      generationConfig: {
        ...MODEL_CONFIG.generationConfig,
        temperature: 0.3, // More deterministic
      },
    });

    const prompt = generateFallbackPrompt(input);
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const parsed = parseAIResponse(text);
    const validated = validateMealPlanResponse(parsed);

    return validated as MealPlan;
  } catch (error) {
    console.error('[Gemini] Fallback generation failed:', error);
    throw new Error(
      'Unable to generate meal plan. Please check your inputs and try again.'
    );
  }
}

/**
 * Test Gemini API connection
 * Used for health checks
 */
export async function testGeminiConnection(): Promise<boolean> {
  try {
    const genAI = initializeGemini();
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const result = await model.generateContent('Say "OK" if you can hear me.');
    const text = result.response.text();
    
    return text.toLowerCase().includes('ok');
  } catch (error) {
    console.error('[Gemini] Connection test failed:', error);
    return false;
  }
}

/**
 * Estimate token count for prompt
 * Useful for cost monitoring
 */
export function estimateTokenCount(text: string): number {
  // Rough estimation: ~4 characters per token
  return Math.ceil(text.length / 4);
}
