import React, { useState } from 'react';
import { ShoppingCart, HelpCircle, Check, RefreshCw } from 'lucide-react';

export default function GroceryListView({ groceryList, setGroceryList, substitutions, onApplySubstitution, appliedSubs }) {
  const [activeCategory, setActiveCategory] = useState('All');

  // Toggle checkout status of grocery items
  const toggleCheckItem = (itemName) => {
    setGroceryList(prev => 
      prev.map(item => 
        item.name === itemName ? { ...item, isChecked: !item.isChecked } : item
      )
    );
  };

  // Group items by category
  const categories = ['All', ...new Set(groceryList.map(item => item.category))];
  
  const filteredList = activeCategory === 'All' 
    ? groceryList 
    : groceryList.filter(item => item.category === activeCategory);

  return (
    <div className="grocery-container">
      <div className="grocery-layout-grid">
        {/* Left Column: Grocery List */}
        <div className="grocery-list-card">
          <div className="grocery-header">
            <div className="grocery-title">
              <ShoppingCart size={18} className="icon-gold" />
              <h3>Smart Shopping List</h3>
            </div>
            <span className="grocery-count">
              {groceryList.filter(i => i.isChecked).length}/{groceryList.length} Checked
            </span>
          </div>

          {/* Category Filter Pills */}
          <div className="category-pills">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                className={`pill-btn ${activeCategory === cat ? 'active-pill' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grocery-items-list">
            {filteredList.length === 0 ? (
              <p className="no-items">No items found in this category.</p>
            ) : (
              filteredList.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`grocery-item ${item.isChecked ? 'grocery-checked' : ''}`}
                  onClick={() => toggleCheckItem(item.name)}
                >
                  <div className="grocery-checkbox-circle">
                    {item.isChecked && <Check size={12} className="text-white" />}
                  </div>
                  <div className="grocery-item-details">
                    <span className="grocery-item-name">{item.name}</span>
                    <span className="grocery-item-category">{item.category}</span>
                  </div>
                  <div className="grocery-item-price-meta">
                    <span className="grocery-qty">{item.quantity} {item.unit}</span>
                    <span className="grocery-price">${item.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Smart Substitutions */}
        <div className="substitutions-card">
          <div className="sub-header">
            <div className="sub-title">
              <RefreshCw size={16} className="icon-gold animate-spin-slow" />
              <h3>Dietary & Budget Swaps</h3>
            </div>
          </div>

          <p className="sub-desc">
            Swap ingredients for allergy, dietary, or cost reasons. The recipe instructions and shopping list totals will automatically adapt!
          </p>

          <div className="subs-list">
            {substitutions.length === 0 ? (
              <p className="no-subs text-muted text-sm">No substitutions available for this plan.</p>
            ) : (
              substitutions.map((sub, idx) => {
                const isSwapped = appliedSubs.includes(sub.original);
                return (
                  <div 
                    key={idx} 
                    className={`sub-item-card ${isSwapped ? 'sub-swapped-active' : ''}`}
                  >
                    <div className="sub-swap-line">
                      <div className="sub-orig-label">
                        <span className="sub-tag sub-tag-orig">Original</span>
                        <span className="sub-ingredient-name">{sub.original}</span>
                      </div>
                      <div className="sub-arrow">→</div>
                      <div className="sub-alt-label">
                        <span className="sub-tag sub-tag-alt">Alternative</span>
                        <span className="sub-ingredient-name-alt">{sub.alternative}</span>
                      </div>
                    </div>
                    
                    <p className="sub-reason">
                      <strong>Reason:</strong> {sub.reason}
                    </p>

                    <button
                      onClick={() => onApplySubstitution(sub.original, sub.alternative)}
                      disabled={isSwapped}
                      className={`btn-sm flex items-center justify-center gap-1 w-full ${
                        isSwapped ? 'btn-success-active' : 'btn-primary'
                      }`}
                    >
                      {isSwapped ? (
                        <>
                          <Check size={14} />
                          <span>Swapped Successfully</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw size={12} />
                          <span>Swap Ingredient</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
