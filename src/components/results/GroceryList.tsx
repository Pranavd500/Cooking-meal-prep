'use client';

/**
 * Grocery List Component
 * Interactive shopping list with copy functionality
 */

import { useState } from 'react';
import { ShoppingCart, Copy, Check, Printer } from 'lucide-react';
import type { GroceryItem } from '@/types/meal';
import { formatCurrency, formatGroceryListAsText } from '@/lib/utils';

interface GroceryListProps {
  items: GroceryItem[];
}

export function GroceryList({ items }: GroceryListProps) {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);

  const toggleItem = (index: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedItems(newChecked);
  };

  const handleCopy = async () => {
    const text = formatGroceryListAsText(
      items.map((item) => ({ item: item.item, quantity: item.quantity }))
    );
    
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Group by category if available
  const groupedItems = items.reduce((acc, item, index) => {
    const category = item.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push({ ...item, originalIndex: index });
    return acc;
  }, {} as Record<string, Array<GroceryItem & { originalIndex: number }>>);

  return (
    <section
      className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
      aria-labelledby="grocery-list-heading"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <ShoppingCart className="mr-2" size={20} aria-hidden="true" />
            <h3 id="grocery-list-heading" className="text-lg font-semibold">
              Shopping List
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label={copied ? 'Copied to clipboard' : 'Copy to clipboard'}
              title="Copy to clipboard"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
            <button
              onClick={handlePrint}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Print shopping list"
              title="Print"
            >
              <Printer size={18} />
            </button>
          </div>
        </div>
        <p className="text-sm text-green-100 mt-1">
          {items.length} items • {checkedItems.size} checked
        </p>
      </div>

      {/* Items */}
      <div className="p-4 max-h-96 overflow-y-auto">
        {Object.keys(groupedItems).length > 1 ? (
          // Grouped by category
          Object.entries(groupedItems).map(([category, categoryItems]) => (
            <div key={category} className="mb-4 last:mb-0">
              <h4 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                {category}
              </h4>
              <ul className="space-y-2" role="list">
                {categoryItems.map((item) => (
                  <li key={item.originalIndex}>
                    <label className="flex items-start p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                      <input
                        type="checkbox"
                        checked={checkedItems.has(item.originalIndex)}
                        onChange={() => toggleItem(item.originalIndex)}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                        aria-label={`Check ${item.item}`}
                      />
                      <div className="ml-3 flex-1">
                        <div className="flex items-baseline justify-between">
                          <span
                            className={`text-sm font-medium ${
                              checkedItems.has(item.originalIndex)
                                ? 'text-gray-400 line-through'
                                : 'text-gray-900'
                            }`}
                          >
                            {item.item}
                          </span>
                          <span className="text-sm text-gray-500 ml-2">
                            {formatCurrency(item.estimatedCost)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{item.quantity}</p>
                      </div>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          // Ungrouped list
          <ul className="space-y-2" role="list">
            {items.map((item, index) => (
              <li key={index}>
                <label className="flex items-start p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={checkedItems.has(index)}
                    onChange={() => toggleItem(index)}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                    aria-label={`Check ${item.item}`}
                  />
                  <div className="ml-3 flex-1">
                    <div className="flex items-baseline justify-between">
                      <span
                        className={`text-sm font-medium ${
                          checkedItems.has(index)
                            ? 'text-gray-400 line-through'
                            : 'text-gray-900'
                        }`}
                      >
                        {item.item}
                      </span>
                      <span className="text-sm text-gray-500 ml-2">
                        {formatCurrency(item.estimatedCost)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{item.quantity}</p>
                  </div>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Total */}
      <div className="bg-gray-50 p-4 border-t border-gray-100">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Estimated Total</span>
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(items.reduce((sum, item) => sum + item.estimatedCost, 0))}
          </span>
        </div>
      </div>
    </section>
  );
}
