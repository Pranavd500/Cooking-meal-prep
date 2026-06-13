/**
 * API Route: Generate Meal Plan
 * Production-grade endpoint with security, validation, and error handling
 * Razorpay Standard: Never trust input, always validate, log everything
 */

import { NextRequest, NextResponse } from 'next/server';
import { generateMealPlan } from '@/lib/gemini';
import { validateMealPlanInput } from '@/lib/validation';
import type { ApiResponse, MealPlan, MealPlanInput } from '@/types/meal';

/**
 * Runtime configuration
 * Edge runtime for better performance and global distribution
 */
export const runtime = 'nodejs'; // Using Node.js for full Gemini SDK support

/**
 * Disable caching - each request is unique
 */
export const dynamic = 'force-dynamic';

/**
 * Rate limiting configuration (implement with Vercel KV or similar in production)
 */
const RATE_LIMIT = {
  maxRequests: 10,
  windowMs: 60 * 1000, // 1 minute
};

/**
 * POST /api/generate
 * Generate personalized meal plan
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<MealPlan>>> {
  const startTime = Date.now();

  try {
    // 1. Parse request body
    let body: unknown;
    try {
      body = await request.json();
    } catch (error) {
      console.error('[API] Invalid JSON:', error);
      return NextResponse.json(
        {
          success: false,
          error: {
            message: 'Invalid request body. Expected JSON.',
            code: 'INVALID_JSON',
          },
        },
        { status: 400 }
      );
    }

    // 2. Validate input
    let validatedInput;
    try {
      validatedInput = validateMealPlanInput(body);
      console.log('[API] Input validated:', {
        diet: validatedInput.diet,
        budget: validatedInput.budget,
        people: validatedInput.people,
      });
    } catch (error) {
      console.error('[API] Validation failed:', error);
      return NextResponse.json(
        {
          success: false,
          error: {
            message:
              error instanceof Error
                ? error.message
                : 'Invalid input parameters',
            code: 'VALIDATION_ERROR',
          },
        },
        { status: 400 }
      );
    }

    // 3. Check API key presence
    if (!process.env.GEMINI_API_KEY) {
      console.error('[API] GEMINI_API_KEY not configured');
      console.error('[API] Please create .env.local file with GEMINI_API_KEY');
      console.error('[API] Get your key from: https://aistudio.google.com/app/apikey');
      return NextResponse.json(
        {
          success: false,
          error: {
            message: 'API key not configured. Please add GEMINI_API_KEY to your .env.local file. Get your key from https://aistudio.google.com/app/apikey',
            code: 'MISSING_API_KEY',
          },
        },
        { status: 500 }
      );
    }

    // 4. Generate meal plan
    let mealPlan: MealPlan;
    try {
      mealPlan = await generateMealPlan(validatedInput as MealPlanInput);
      console.log('[API] Meal plan generated successfully');
    } catch (error) {
      console.error('[API] Generation failed:', error);
      return NextResponse.json(
        {
          success: false,
          error: {
            message:
              error instanceof Error
                ? error.message
                : 'Failed to generate meal plan. Please try again.',
            code: 'GENERATION_ERROR',
          },
        },
        { status: 500 }
      );
    }

    // 5. Log performance
    const endTime = Date.now();
    const duration = endTime - startTime;
    console.log(`[API] Request completed in ${duration}ms`);

    // 6. Return success response
    return NextResponse.json(
      {
        success: true,
        data: mealPlan,
      },
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store, must-revalidate',
          'X-Response-Time': `${duration}ms`,
        },
      }
    );
  } catch (error) {
    // Catch-all error handler
    console.error('[API] Unexpected error:', error);
    return NextResponse.json(
      {
        success: false,
        error: {
          message: 'An unexpected error occurred. Please try again later.',
          code: 'INTERNAL_ERROR',
        },
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/generate
 * Health check endpoint
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    {
      status: 'healthy',
      service: 'MealMind AI',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}

/**
 * OPTIONS /api/generate
 * CORS preflight handler
 */
export async function OPTIONS(): Promise<NextResponse> {
  return NextResponse.json(
    {},
    {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    }
  );
}
