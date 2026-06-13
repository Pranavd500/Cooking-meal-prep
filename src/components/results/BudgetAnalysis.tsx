/**
 * Budget Analysis Component
 * Visual budget tracking and status
 */

import { PiggyBank, TrendingDown, TrendingUp, Check } from 'lucide-react';
import type { BudgetAnalysis as BudgetAnalysisType } from '@/types/meal';
import { formatCurrency, getBudgetStatusColor } from '@/lib/utils';

interface BudgetAnalysisProps {
  analysis: BudgetAnalysisType;
}

export function BudgetAnalysis({ analysis }: BudgetAnalysisProps) {
  const percentageUsed = (analysis.totalCost / (analysis.totalCost + analysis.remaining)) * 100;
  
  const getStatusIcon = () => {
    if (analysis.withinBudget) {
      return <Check size={20} className="text-green-600" aria-hidden="true" />;
    }
    return <TrendingUp size={20} className="text-red-600" aria-hidden="true" />;
  };

  const getStatusColor = () => {
    if (analysis.status === 'Within Budget') return 'bg-green-50 border-green-200';
    if (analysis.status === 'At Budget') return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  return (
    <section
      className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
      aria-labelledby="budget-analysis-heading"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4">
        <div className="flex items-center">
          <PiggyBank className="mr-2" size={20} aria-hidden="true" />
          <h3 id="budget-analysis-heading" className="text-lg font-semibold">
            Budget Analysis
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Status Card */}
        <div className={`rounded-lg border-2 p-4 ${getStatusColor()}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Status</span>
            {getStatusIcon()}
          </div>
          <p className={`text-lg font-bold ${getBudgetStatusColor(analysis.status)}`}>
            {analysis.status}
          </p>
        </div>

        {/* Budget Metrics */}
        <div className="space-y-4">
          <div className="flex justify-between items-baseline">
            <span className="text-sm text-gray-600">Total Cost</span>
            <span className="text-2xl font-bold text-gray-900">
              {formatCurrency(analysis.totalCost)}
            </span>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-sm text-gray-600">Budget</span>
            <span className="text-lg font-semibold text-gray-700">
              {formatCurrency(analysis.totalCost + analysis.remaining)}
            </span>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-sm text-gray-600">
              {analysis.withinBudget ? 'Remaining' : 'Over by'}
            </span>
            <span
              className={`text-lg font-semibold ${
                analysis.withinBudget ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {analysis.withinBudget ? (
                <span className="flex items-center">
                  <TrendingDown size={16} className="mr-1" aria-hidden="true" />
                  {formatCurrency(analysis.remaining)}
                </span>
              ) : (
                <span className="flex items-center">
                  <TrendingUp size={16} className="mr-1" aria-hidden="true" />
                  {formatCurrency(Math.abs(analysis.remaining))}
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-xs text-gray-600 mb-2">
            <span>Budget Usage</span>
            <span>{Math.round(percentageUsed)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                percentageUsed > 100
                  ? 'bg-red-500'
                  : percentageUsed > 90
                  ? 'bg-yellow-500'
                  : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(percentageUsed, 100)}%` }}
              role="progressbar"
              aria-valuenow={Math.round(percentageUsed)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Budget usage percentage"
            />
          </div>
        </div>

        {/* Breakdown (if available) */}
        {analysis.breakdown && (
          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Cost Breakdown</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2" aria-hidden="true" />
                  Breakfast
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {formatCurrency(analysis.breakdown.breakfast)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2" aria-hidden="true" />
                  Lunch
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {formatCurrency(analysis.breakdown.lunch)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-2" aria-hidden="true" />
                  Dinner
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {formatCurrency(analysis.breakdown.dinner)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
