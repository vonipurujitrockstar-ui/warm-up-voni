import React from 'react';
import { DollarSign, ShieldAlert, CheckCircle, Percent, ArrowDown } from 'lucide-react';

export default function BudgetDashboard({ budgetSummary, activeDiscounts, onToggleDiscount }) {
  const { targetBudget, totalEstimatedCost, isFeasible, difference } = budgetSummary;

  // Cost saving action items list
  const optimizationTips = [
    {
      id: 'generic',
      label: 'Choose Store Brand / Generic',
      reduction: 15,
      description: 'Opt for generic canned goods and grains over brand name equivalents.'
    },
    {
      id: 'pantry',
      label: 'Exclude Basic Pantry Staples',
      reduction: 10,
      description: 'Assume you already have oils, salt, pepper, sugar, and basic spices.'
    },
    {
      id: 'discount_store',
      label: 'Shop at Discount Supermarket',
      reduction: 12,
      description: 'Visit lower-cost grocery chains rather than premium organic food markets.'
    }
  ];

  // Calculate percentage of budget used
  const budgetPercentage = Math.round((totalEstimatedCost / targetBudget) * 100);
  
  // Decide color scale for budget meter
  let progressColor = '#22c55e'; // Green
  if (budgetPercentage > 100) {
    progressColor = '#ef4444'; // Red
  } else if (budgetPercentage > 85) {
    progressColor = '#f59e0b'; // Amber
  }

  return (
    <div className="budget-dashboard-card">
      <div className="budget-dashboard-header">
        <div className="budget-title">
          <DollarSign size={18} className="icon-gold" />
          <h3>Budget Feasibility Analysis</h3>
        </div>
      </div>

      <div className="budget-analytics-grid">
        {/* Left: Gauge Panel */}
        <div className="budget-gauge-panel">
          <div className="gauge-stats">
            <div className="gauge-item">
              <span className="gauge-label">Total Cost</span>
              <span className="gauge-value font-mono">${totalEstimatedCost.toFixed(2)}</span>
            </div>
            <div className="gauge-divider">/</div>
            <div className="gauge-item">
              <span className="gauge-label">Target Budget</span>
              <span className="gauge-value font-mono text-muted">${targetBudget.toFixed(2)}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="budget-progress-bg">
            <div 
              className="budget-progress-fill" 
              style={{ 
                width: `${Math.min(100, budgetPercentage)}%`,
                backgroundColor: progressColor 
              }}
            />
          </div>
          
          <div className="budget-percentage-text">
            Using <strong>{budgetPercentage}%</strong> of your target limit.
          </div>

          {/* Status Banners */}
          {isFeasible ? (
            <div className="budget-alert alert-success">
              <CheckCircle size={18} />
              <div>
                <strong>Within Budget!</strong> Your current meal plan is financially feasible. You saved <strong>${Math.abs(difference).toFixed(2)}</strong>!
              </div>
            </div>
          ) : (
            <div className="budget-alert alert-danger">
              <ShieldAlert size={18} />
              <div>
                <strong>Over Budget!</strong> Current plan exceeds your target by <strong>${difference.toFixed(2)}</strong>. Apply optimization actions below to lower your cost.
              </div>
            </div>
          )}
        </div>

        {/* Right: Cost-Saving Checklist */}
        <div className="budget-optimization-panel">
          <h4 className="optim-title">
            <Percent size={14} className="icon-gold" />
            <span>Smart Cost-Saving Actions</span>
          </h4>
          
          <p className="optim-desc">
            Activate these practical adjustments to scale down ingredients pricing:
          </p>

          <div className="optimization-list">
            {optimizationTips.map((tip) => {
              const isChecked = activeDiscounts.includes(tip.id);
              return (
                <div 
                  key={tip.id} 
                  className={`optim-item ${isChecked ? 'optim-item-active' : ''}`}
                  onClick={() => onToggleDiscount(tip.id)}
                >
                  <div className="optim-checkbox">
                    {isChecked && <CheckCircle size={14} className="text-gold" />}
                  </div>
                  <div className="optim-info">
                    <div className="optim-label-row">
                      <span className="optim-label">{tip.label}</span>
                      <span className="optim-discount-badge">
                        <ArrowDown size={10} /> {tip.reduction}%
                      </span>
                    </div>
                    <span className="optim-description">{tip.description}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
