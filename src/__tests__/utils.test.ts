/**
 * Utility Functions Tests
 */

import {
  formatCurrency,
  formatDuration,
  truncate,
  isEmpty,
  capitalize,
  formatGroceryListAsText,
} from '@/lib/utils';

describe('Currency Formatting', () => {
  it('should format Indian currency correctly', () => {
    expect(formatCurrency(500)).toBe('₹500');
    expect(formatCurrency(1000)).toBe('₹1,000');
    expect(formatCurrency(100000)).toBe('₹1,00,000');
  });

  it('should handle zero', () => {
    expect(formatCurrency(0)).toBe('₹0');
  });

  it('should round to nearest rupee', () => {
    expect(formatCurrency(499.9)).toBe('₹500');
    expect(formatCurrency(499.1)).toBe('₹499');
  });
});

describe('Duration Formatting', () => {
  it('should format minutes correctly', () => {
    expect(formatDuration(15)).toBe('15 min');
    expect(formatDuration(30)).toBe('30 min');
    expect(formatDuration(45)).toBe('45 min');
  });

  it('should format hours correctly', () => {
    expect(formatDuration(60)).toBe('1h');
    expect(formatDuration(120)).toBe('2h');
  });

  it('should format hours and minutes', () => {
    expect(formatDuration(75)).toBe('1h 15m');
    expect(formatDuration(90)).toBe('1h 30m');
  });

  it('should handle zero', () => {
    expect(formatDuration(0)).toBe('0 min');
  });
});

describe('Text Truncation', () => {
  it('should truncate long text', () => {
    const text = 'This is a very long text that needs to be truncated';
    expect(truncate(text, 20)).toBe('This is a very lo...');
  });

  it('should not truncate short text', () => {
    const text = 'Short text';
    expect(truncate(text, 20)).toBe('Short text');
  });

  it('should handle exact length', () => {
    const text = 'Exact';
    expect(truncate(text, 5)).toBe('Exact');
  });
});

describe('Empty Check', () => {
  it('should identify empty values', () => {
    expect(isEmpty(null)).toBe(true);
    expect(isEmpty(undefined)).toBe(true);
    expect(isEmpty('')).toBe(true);
    expect(isEmpty('   ')).toBe(true);
    expect(isEmpty([])).toBe(true);
    expect(isEmpty({})).toBe(true);
  });

  it('should identify non-empty values', () => {
    expect(isEmpty('text')).toBe(false);
    expect(isEmpty([1, 2, 3])).toBe(false);
    expect(isEmpty({ key: 'value' })).toBe(false);
    expect(isEmpty(0)).toBe(false);
    expect(isEmpty(false)).toBe(false);
  });
});

describe('Capitalization', () => {
  it('should capitalize first letter', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('world')).toBe('World');
  });

  it('should handle single character', () => {
    expect(capitalize('a')).toBe('A');
  });

  it('should handle already capitalized', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });

  it('should handle empty string', () => {
    expect(capitalize('')).toBe('');
  });
});

describe('Grocery List Formatting', () => {
  it('should format grocery list as text', () => {
    const items = [
      { item: 'Milk', quantity: '500ml' },
      { item: 'Bread', quantity: '2 units' },
      { item: 'Eggs', quantity: '6 pieces' },
    ];

    const result = formatGroceryListAsText(items);
    expect(result).toContain('1. Milk - 500ml');
    expect(result).toContain('2. Bread - 2 units');
    expect(result).toContain('3. Eggs - 6 pieces');
  });

  it('should handle empty list', () => {
    const result = formatGroceryListAsText([]);
    expect(result).toBe('');
  });

  it('should handle single item', () => {
    const items = [{ item: 'Milk', quantity: '500ml' }];
    const result = formatGroceryListAsText(items);
    expect(result).toBe('1. Milk - 500ml');
  });
});
