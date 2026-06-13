/**
 * Validation Tests
 * Ensures input sanitization and security
 */

import {
  validateMealPlanInput,
  safeMealPlanValidation,
  sanitizeString,
} from '@/lib/validation';

describe('Meal Plan Input Validation', () => {
  describe('Valid Inputs', () => {
    it('should accept valid input with all required fields', () => {
      const validInput = {
        diet: 'vegetarian',
        budget: 500,
        cookTime: 30,
        people: 2,
      };

      const result = validateMealPlanInput(validInput);
      expect(result.diet).toBe('vegetarian');
      expect(result.budget).toBe(500);
      expect(result.cookTime).toBe(30);
      expect(result.people).toBe(2);
    });

    it('should accept optional fields', () => {
      const input = {
        diet: 'vegan',
        budget: 1000,
        cookTime: 60,
        people: 4,
        name: 'John Doe',
        healthGoal: 'muscle-gain',
        allergies: 'peanuts',
        cuisine: 'indian',
      };

      const result = validateMealPlanInput(input);
      expect(result.name).toBe('John Doe');
      expect(result.healthGoal).toBe('muscle-gain');
      expect(result.allergies).toBe('peanuts');
      expect(result.cuisine).toBe('indian');
    });

    it('should trim whitespace from string inputs', () => {
      const input = {
        diet: 'vegetarian',
        budget: 500,
        cookTime: 30,
        people: 2,
        name: '  Trimmed Name  ',
        allergies: '  soy, gluten  ',
      };

      const result = validateMealPlanInput(input);
      expect(result.name).toBe('Trimmed Name');
      expect(result.allergies).toBe('soy, gluten');
    });
  });

  describe('Invalid Inputs - Budget', () => {
    it('should reject budget below minimum', () => {
      const input = {
        diet: 'vegetarian',
        budget: 50, // Below minimum of 100
        cookTime: 30,
        people: 2,
      };

      expect(() => validateMealPlanInput(input)).toThrow();
    });

    it('should reject budget above maximum', () => {
      const input = {
        diet: 'vegetarian',
        budget: 6000, // Above maximum of 5000
        cookTime: 30,
        people: 2,
      };

      expect(() => validateMealPlanInput(input)).toThrow();
    });

    it('should reject non-integer budget', () => {
      const input = {
        diet: 'vegetarian',
        budget: 500.50, // Must be integer
        cookTime: 30,
        people: 2,
      };

      expect(() => validateMealPlanInput(input)).toThrow();
    });
  });

  describe('Invalid Inputs - Diet Type', () => {
    it('should reject invalid diet type', () => {
      const input = {
        diet: 'invalid-diet',
        budget: 500,
        cookTime: 30,
        people: 2,
      };

      expect(() => validateMealPlanInput(input)).toThrow();
    });
  });

  describe('Invalid Inputs - Cooking Time', () => {
    it('should reject invalid cooking time', () => {
      const input = {
        diet: 'vegetarian',
        budget: 500,
        cookTime: 45, // Must be 15, 30, or 60
        people: 2,
      };

      expect(() => validateMealPlanInput(input)).toThrow();
    });
  });

  describe('Invalid Inputs - People Count', () => {
    it('should reject people count below minimum', () => {
      const input = {
        diet: 'vegetarian',
        budget: 500,
        cookTime: 30,
        people: 0, // Below minimum of 1
      };

      expect(() => validateMealPlanInput(input)).toThrow();
    });

    it('should reject people count above maximum', () => {
      const input = {
        diet: 'vegetarian',
        budget: 500,
        cookTime: 30,
        people: 15, // Above maximum of 10
      };

      expect(() => validateMealPlanInput(input)).toThrow();
    });
  });

  describe('Safe Validation', () => {
    it('should return success for valid input', () => {
      const input = {
        diet: 'vegetarian',
        budget: 500,
        cookTime: 30,
        people: 2,
      };

      const result = safeMealPlanValidation(input);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.diet).toBe('vegetarian');
      }
    });

    it('should return error for invalid input without throwing', () => {
      const input = {
        diet: 'invalid',
        budget: 50,
        cookTime: 30,
        people: 2,
      };

      const result = safeMealPlanValidation(input);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBeDefined();
      }
    });
  });
});

describe('String Sanitization', () => {
  it('should remove HTML tags', () => {
    const input = '<script>alert("xss")</script>Hello';
    const result = sanitizeString(input);
    expect(result).not.toContain('<');
    expect(result).not.toContain('>');
  });

  it('should remove curly braces', () => {
    const input = 'Test {something} here';
    const result = sanitizeString(input);
    expect(result).not.toContain('{');
    expect(result).not.toContain('}');
  });

  it('should trim whitespace', () => {
    const input = '   trimmed   ';
    const result = sanitizeString(input);
    expect(result).toBe('trimmed');
  });

  it('should handle empty strings', () => {
    const input = '';
    const result = sanitizeString(input);
    expect(result).toBe('');
  });

  it('should handle strings with only spaces', () => {
    const input = '     ';
    const result = sanitizeString(input);
    expect(result).toBe('');
  });
});
