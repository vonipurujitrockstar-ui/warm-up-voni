import React, { useState, useEffect, useMemo } from 'react';
import ApiKeyConfig from './components/ApiKeyConfig';
import PlannerForm from './components/PlannerForm';
import MealPlanView from './components/MealPlanView';
import GroceryListView from './components/GroceryListView';
import BudgetDashboard from './components/BudgetDashboard';
import { generateAiPlan } from './utils/geminiApi';
import { Sparkles, Calendar, BookOpen, ShoppingBag, DollarSign, Dumbbell, Zap, Coffee } from 'lucide-react';
import './App.css';

export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('chefplan_gemini_key') || '');
  const [apiMode, setApiMode] = useState(() => localStorage.getItem('chefplan_gemini_key') ? 'gemini' : 'mock');
  const [plan, setPlan] = useState(null);
  const [groceryList, setGroceryList] = useState([]);
  const [activeDiscounts, setActiveDiscounts] = useState([]);
  const [appliedSubs, setAppliedSubs] = useState([]);
  const [activeTab, setActiveTab] = useState('meals');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Run initial plan generation on first load to make the app immediately interactive
  useEffect(() => {
    handleGeneratePlan({
      dayDescription: 'A busy workday with virtual meetings, a heavy workout in the late afternoon, and a cozy evening.',
      diet: 'none',
      budget: 45,
      householdSize: 2,
      skillLevel: 'Beginner',
      timeAvailable: 'Moderate'
    });
  }, []);

  const handleGeneratePlan = async (inputs) => {
    setIsLoading(true);
    setError(null);
    setActiveDiscounts([]);
    setAppliedSubs([]);
    
    try {
      const activeKey = apiMode === 'gemini' ? apiKey : '';
      const result = await generateAiPlan(inputs, activeKey);
      
      if (result && result.success) {
        setPlan(result);
        setGroceryList(result.groceryList || []);
      } else {
        throw new Error("Could not parse meal plan structure.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to create meal plan. Please check your network connection or try switching to Mock Mode.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleDiscount = (tipId) => {
    setActiveDiscounts(prev => 
      prev.includes(tipId) ? prev.filter(id => id !== tipId) : [...prev, tipId]
    );
  };

  const handleApplySubstitution = (original, alternative) => {
    setAppliedSubs(prev => [...prev, original]);
    setGroceryList(prevList => 
      prevList.map(item => {
        if (item.name.toLowerCase() === original.toLowerCase()) {
          // Alternative ingredients are scaled and usually cheaper/staple options
          return {
            ...item,
            name: alternative,
            totalPrice: Math.round(item.totalPrice * 0.85 * 100) / 100
          };
        }
        return item;
      })
    );
  };

  // Memoized adjusted grocery list containing applied cost-saving discounts
  const adjustedGroceryList = useMemo(() => {
    let discountMultiplier = 1.0;
    if (activeDiscounts.includes('generic')) discountMultiplier -= 0.15;
    if (activeDiscounts.includes('pantry')) discountMultiplier -= 0.10;
    if (activeDiscounts.includes('discount_store')) discountMultiplier -= 0.12;

    return groceryList.map(item => ({
      ...item,
      totalPrice: Math.max(0.05, Math.round(item.totalPrice * discountMultiplier * 100) / 100)
    }));
  }, [groceryList, activeDiscounts]);

  // Memoized budget summary calculation
  const budgetSummary = useMemo(() => {
    if (!plan) return null;
    const cost = adjustedGroceryList.reduce((sum, item) => sum + item.totalPrice, 0);
    const target = plan.budgetSummary.targetBudget;
    const diff = cost - target;
    return {
      targetBudget: target,
      totalEstimatedCost: Math.round(cost * 100) / 100,
      isFeasible: cost <= target,
      difference: Math.round(diff * 100) / 100,
      householdSize: plan.budgetSummary.householdSize
    };
  }, [plan, adjustedGroceryList]);

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-logo">
            <Sparkles className="logo-spark" size={24} />
          </div>
          <div>
            <h1 className="brand-title">ChefPlan <span className="title-ai">AI</span></h1>
            <p className="brand-subtitle">Smart AI cooking list & budget feasibility engine</p>
          </div>
        </div>
        
        <ApiKeyConfig 
          apiKey={apiKey} 
          setApiKey={setApiKey} 
          apiMode={apiMode} 
          setApiMode={setApiMode} 
        />
      </header>

      <main className="app-main-layout">
        {/* Input Intake Panel */}
        <section className="app-input-section">
          <div className="section-header-card">
            <h2>🍳 Daily Kitchen Planner</h2>
            <p>Tell the assistant about your schedule, diet, and budget to craft a personalized kitchen checklist.</p>
          </div>
          <PlannerForm onGenerate={handleGeneratePlan} isLoading={isLoading} />
        </section>

        {/* Results Panel */}
        <section className="app-results-section">
          {isLoading && (
            <div className="loading-container">
              <div className="spinner" />
              <h3>Crafting Your Chef Plan</h3>
              <p>Consulting recipe index, scaling portions, and building budget calculations...</p>
            </div>
          )}

          {error && (
            <div className="error-container">
              <p className="error-msg">⚠️ {error}</p>
            </div>
          )}

          {!isLoading && !error && plan && (
            <div className="plan-output-wrapper">
              
              {/* API Key warnings/fallback alerts */}
              {plan.apiWarning && (
                <div className="api-warning-banner">
                  {plan.apiWarning}
                </div>
              )}

              {/* AI Context Modifications Banner */}
              <div className="ai-context-banner">
                <div className="context-title">
                  <Zap size={16} className="text-gold" />
                  <h4>Smart Schedule Adaptations</h4>
                </div>
                <div className="context-pills-row">
                  {plan.dayContext.isWorkout && (
                    <span className="context-pill bg-workout">
                      <Dumbbell size={12} /> High-Protein Recovery
                    </span>
                  )}
                  {plan.dayContext.isBusy && (
                    <span className="context-pill bg-busy">
                      <Zap size={12} /> Time-Saving Speed Prep
                    </span>
                  )}
                  {plan.dayContext.isCozy && (
                    <span className="context-pill bg-cozy">
                      <Coffee size={12} /> Comfort Flavors
                    </span>
                  )}
                </div>
                {plan.dayContext.modifications?.length > 0 ? (
                  <ul className="context-mods-list">
                    {plan.dayContext.modifications.map((mod, i) => (
                      <li key={i}>{mod}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="context-mods-desc">Your meals are aligned with standard preparation speeds and basic parameters.</p>
                )}
              </div>

              {/* Tab Navigation */}
              <nav className="output-tabs">
                <button
                  onClick={() => setActiveTab('meals')}
                  className={`tab-link ${activeTab === 'meals' ? 'tab-link-active' : ''}`}
                >
                  <BookOpen size={16} />
                  <span>Meal Plan & Timers</span>
                </button>
                <button
                  onClick={() => setActiveTab('grocery')}
                  className={`tab-link ${activeTab === 'grocery' ? 'tab-link-active' : ''}`}
                >
                  <ShoppingBag size={16} />
                  <span>Grocery & Swaps</span>
                </button>
                <button
                  onClick={() => setActiveTab('budget')}
                  className={`tab-link ${activeTab === 'budget' ? 'tab-link-active' : ''}`}
                >
                  <DollarSign size={16} />
                  <span>Budget Feasibility</span>
                </button>
              </nav>

              {/* Tab Outputs */}
              <div className="tab-content-container">
                {activeTab === 'meals' && (
                  <MealPlanView plan={plan} />
                )}
                {activeTab === 'grocery' && (
                  <GroceryListView 
                    groceryList={adjustedGroceryList} 
                    setGroceryList={setGroceryList} 
                    substitutions={plan.substitutions || []}
                    onApplySubstitution={handleApplySubstitution}
                    appliedSubs={appliedSubs}
                  />
                )}
                {activeTab === 'budget' && budgetSummary && (
                  <BudgetDashboard 
                    budgetSummary={budgetSummary} 
                    activeDiscounts={activeDiscounts}
                    onToggleDiscount={handleToggleDiscount}
                  />
                )}
              </div>
            </div>
          )}
        </section>
      </main>
      
      <footer className="app-footer">
        <p>© 2026 ChefPlan AI. Created for PromptWars Build with AI. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
}
