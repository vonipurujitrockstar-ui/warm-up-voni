import React, { useState } from 'react';
import { Sparkles, Soup, DollarSign, Users, Flame, Clock } from 'lucide-react';

export default function PlannerForm({ onGenerate, isLoading }) {
  const [dayDescription, setDayDescription] = useState('I have a busy morning with Zoom calls, a heavy workout in the late afternoon, and want a quick and healthy dinner.');
  const [diet, setDiet] = useState('none');
  const [budget, setBudget] = useState(40);
  const [householdSize, setHouseholdSize] = useState(2);
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [timeAvailable, setTimeAvailable] = useState('Moderate');

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate({
      dayDescription,
      diet,
      budget: parseFloat(budget) || 30,
      householdSize: parseInt(householdSize) || 1,
      skillLevel,
      timeAvailable
    });
  };

  const samplePrompts = [
    { text: "💪 Gym Day", value: "Tireless gym session in the evening, need high protein meals." },
    { text: "💼 Hectic Workday", value: "Busy workday with back-to-back meetings, no time for long prep." },
    { text: "🛋️ Lazy Weekend", value: "Relaxing weekend day at home, want a slow-cooked cozy dinner." }
  ];

  return (
    <form onSubmit={handleSubmit} className="planner-form">
      <div className="form-group">
        <label htmlFor="dayDescription" className="form-label flex justify-between">
          <span>Describe Your Day & Schedule</span>
          <span className="text-muted text-xs">AI will adjust ingredients & times</span>
        </label>
        <textarea
          id="dayDescription"
          rows={3}
          value={dayDescription}
          onChange={(e) => setDayDescription(e.target.value)}
          placeholder="e.g., I'm working from home today, doing a run at 5 PM, and hosting a movie night with friends."
          className="form-textarea"
          required
        />
        <div className="quick-tags">
          {samplePrompts.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setDayDescription(p.value)}
              className="quick-tag-btn"
            >
              {p.text}
            </button>
          ))}
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="diet" className="form-label">
            <Soup size={14} className="icon-gold" />
            <span>Dietary Preference</span>
          </label>
          <select
            id="diet"
            value={diet}
            onChange={(e) => setDiet(e.target.value)}
            className="form-select"
          >
            <option value="none">Standard (No Restrictions)</option>
            <option value="vegan">Vegan</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="keto">Keto (Low Carb)</option>
            <option value="glutenfree">Gluten-Free</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="budget" className="form-label">
            <DollarSign size={14} className="icon-gold" />
            <span>Target Budget ($)</span>
          </label>
          <input
            id="budget"
            type="number"
            min="5"
            max="300"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="form-input-number"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="householdSize" className="form-label">
            <Users size={14} className="icon-gold" />
            <span>Portions (People)</span>
          </label>
          <select
            id="householdSize"
            value={householdSize}
            onChange={(e) => setHouseholdSize(e.target.value)}
            className="form-select"
          >
            <option value="1">1 Person</option>
            <option value="2">2 People</option>
            <option value="4">4 People</option>
            <option value="6">6 People</option>
          </select>
        </div>

        <div className="form-grid-half">
          <div className="form-group">
            <label htmlFor="skillLevel" className="form-label">
              <Flame size={14} className="icon-gold" />
              <span>Skill Level</span>
            </label>
            <select
              id="skillLevel"
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value)}
              className="form-select"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Chef">Chef</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="timeAvailable" className="form-label">
              <Clock size={14} className="icon-gold" />
              <span>Prep Time Limit</span>
            </label>
            <select
              id="timeAvailable"
              value={timeAvailable}
              onChange={(e) => setTimeAvailable(e.target.value)}
              className="form-select"
            >
              <option value="Quick">Quick (≤ 30m total)</option>
              <option value="Moderate">Moderate (≤ 1h total)</option>
              <option value="Leisurely">Leisurely (Flexible)</option>
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`btn-primary btn-lg flex items-center justify-center gap-2 ${isLoading ? 'btn-loading' : ''}`}
      >
        <Sparkles size={18} />
        {isLoading ? 'Crafting Your Plan...' : 'Generate AI Cooking Plan'}
      </button>
    </form>
  );
}
