import React, { useState, useEffect } from 'react';
import { Clock, Play, Pause, RotateCcw, CheckSquare, ListTodo, ShieldAlert, Award } from 'lucide-react';

export default function MealPlanView({ plan }) {
  const [selectedMealIndex, setSelectedMealIndex] = useState(0); // Default to Breakfast
  const [checkedSteps, setCheckedSteps] = useState({});
  const [timerState, setTimerState] = useState({
    secondsLeft: 0,
    isActive: false,
    duration: 0,
    label: ''
  });

  const meals = plan?.meals || [];
  const currentMeal = meals[selectedMealIndex];

  // Reset checked steps when the plan changes
  useEffect(() => {
    setCheckedSteps({});
    setTimerState({ secondsLeft: 0, isActive: false, duration: 0, label: '' });
  }, [plan]);

  // Timer Tick Hook
  useEffect(() => {
    let interval = null;
    if (timerState.isActive && timerState.secondsLeft > 0) {
      interval = setInterval(() => {
        setTimerState(prev => ({
          ...prev,
          secondsLeft: prev.secondsLeft - 1
        }));
      }, 1000);
    } else if (timerState.secondsLeft === 0 && timerState.isActive) {
      setTimerState(prev => ({ ...prev, isActive: false }));
      // Alarm trigger - play a retro beep or show visual alert
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
        gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.8);
      } catch (e) {
        console.warn('Audio context blocked by browser policy until user gesture.');
      }
      alert(`⏰ Timer Finished: ${timerState.label}!`);
    }
    return () => clearInterval(interval);
  }, [timerState.isActive, timerState.secondsLeft]);

  if (meals.length === 0) return null;

  const toggleStep = (mealId, stepIdx) => {
    const key = `${mealId}-${stepIdx}`;
    setCheckedSteps(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const startTimer = (minutes, label) => {
    setTimerState({
      secondsLeft: minutes * 60,
      isActive: true,
      duration: minutes * 60,
      label: label
    });
  };

  const toggleTimerActive = () => {
    setTimerState(prev => ({ ...prev, isActive: !prev.isActive }));
  };

  const resetTimer = () => {
    setTimerState(prev => ({ ...prev, secondsLeft: prev.duration, isActive: false }));
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Calculate completion percentage for the current meal
  const currentMealSteps = currentMeal?.instructions || [];
  const currentMealCheckedCount = currentMealSteps.reduce((acc, _, idx) => {
    return acc + (checkedSteps[`${currentMeal.id}-${idx}`] ? 1 : 0);
  }, 0);
  const completionPercentage = currentMealSteps.length > 0 
    ? Math.round((currentMealCheckedCount / currentMealSteps.length) * 100)
    : 0;

  return (
    <div className="meal-plan-container">
      {/* Tab Selectors */}
      <div className="meal-tabs">
        {meals.map((meal, idx) => (
          <button
            key={meal.id || idx}
            onClick={() => setSelectedMealIndex(idx)}
            className={`meal-tab-btn ${selectedMealIndex === idx ? 'active-tab' : ''}`}
          >
            <span className="tab-type">{meal.type.toUpperCase()}</span>
            <span className="tab-name">{meal.name}</span>
          </button>
        ))}
      </div>

      <div className="plan-details-grid">
        {/* Left Side: Meal Card & Nutrition */}
        <div className="meal-info-card">
          <div className="meal-card-header">
            <span className="meal-badge">{currentMeal.type}</span>
            <div className="meal-time-meta">
              <Clock size={14} className="text-muted" />
              <span>Prep: {currentMeal.prepTime}m | Cook: {currentMeal.cookTime}m</span>
            </div>
          </div>
          
          <h2 className="meal-title-large">{currentMeal.name}</h2>
          <p className="meal-description">{currentMeal.description}</p>

          <div className="nutrition-grid">
            <div className="nutr-item">
              <span className="nutr-val">{currentMeal.calories}</span>
              <span className="nutr-label">Calories</span>
            </div>
            <div className="nutr-item">
              <span className="nutr-val">{currentMeal.protein}g</span>
              <span className="nutr-label">Protein</span>
            </div>
            <div className="nutr-item">
              <span className="nutr-val">{currentMeal.carbs}g</span>
              <span className="nutr-label">Carbs</span>
            </div>
            <div className="nutr-item">
              <span className="nutr-val">{currentMeal.fat}g</span>
              <span className="nutr-label">Fats</span>
            </div>
          </div>

          <div className="meal-tags-list">
            <div className="skill-level-indicator">
              <Award size={14} className="icon-gold" />
              <span>Skill: {currentMeal.skillLevel}</span>
            </div>
            {currentMeal.tags?.map((t, idx) => (
              <span key={idx} className="meal-tag">#{t}</span>
            ))}
          </div>

          {/* Active Timer Display */}
          {timerState.secondsLeft > 0 && (
            <div className="active-timer-box">
              <div className="timer-header">
                <span className="timer-title">⏰ {timerState.label}</span>
                <span className="timer-countdown">{formatTime(timerState.secondsLeft)}</span>
              </div>
              <div className="timer-progress-bg">
                <div 
                  className="timer-progress-fill" 
                  style={{ width: `${(timerState.secondsLeft / timerState.duration) * 100}%` }}
                />
              </div>
              <div className="timer-controls">
                <button onClick={toggleTimerActive} className="btn-primary btn-xs">
                  {timerState.isActive ? <Pause size={12} /> : <Play size={12} />}
                  <span>{timerState.isActive ? 'Pause' : 'Start'}</span>
                </button>
                <button onClick={resetTimer} className="btn-secondary btn-xs">
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Interactive To-Do List */}
        <div className="todo-list-card">
          <div className="todo-header">
            <div className="todo-title">
              <ListTodo size={18} className="icon-gold" />
              <h3>Cooking Checklist</h3>
            </div>
            <span className="completion-badge">{completionPercentage}% Done</span>
          </div>

          {/* Progress Bar */}
          <div className="todo-progress-bar-bg">
            <div 
              className="todo-progress-bar-fill" 
              style={{ width: `${completionPercentage}%` }}
            />
          </div>

          <div className="todo-steps-list">
            {currentMealSteps.map((step, idx) => {
              const isStepChecked = !!checkedSteps[`${currentMeal.id}-${idx}`];
              return (
                <div 
                  key={idx} 
                  className={`todo-step-item ${isStepChecked ? 'step-completed' : ''}`}
                >
                  <button 
                    onClick={() => toggleStep(currentMeal.id, idx)}
                    className="step-checkbox-btn"
                  >
                    <CheckSquare 
                      size={18} 
                      className={isStepChecked ? 'checkbox-active' : 'checkbox-inactive'} 
                    />
                  </button>
                  
                  <div className="step-text-container">
                    <span className="step-number">Step {idx + 1}</span>
                    <p className="step-text">{step.text}</p>
                    
                    {/* Add step timer trigger if wait minutes > 0 */}
                    {step.wait > 0 && (
                      <button
                        type="button"
                        onClick={() => startTimer(step.wait, `Step ${idx + 1} Timer`)}
                        className="step-timer-trigger"
                      >
                        <Clock size={12} />
                        <span>Start {step.wait} Min Timer</span>
                      </button>
                    )}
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
