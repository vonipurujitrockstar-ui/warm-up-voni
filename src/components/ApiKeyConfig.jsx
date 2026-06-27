import React, { useState } from 'react';
import { Key, Eye, EyeOff, CheckCircle, HelpCircle } from 'lucide-react';

export default function ApiKeyConfig({ apiKey, setApiKey, apiMode, setApiMode }) {
  const [showKey, setShowKey] = useState(false);
  const [inputKey, setInputKey] = useState(apiKey);
  const [isSaved, setIsSaved] = useState(!!apiKey);

  const handleSave = () => {
    setApiKey(inputKey);
    localStorage.setItem('chefplan_gemini_key', inputKey);
    setIsSaved(!!inputKey);
    if (inputKey) {
      setApiMode('gemini');
    } else {
      setApiMode('mock');
    }
  };

  const handleClear = () => {
    setInputKey('');
    setApiKey('');
    localStorage.removeItem('chefplan_gemini_key');
    setIsSaved(false);
    setApiMode('mock');
  };

  return (
    <div className="api-config-card">
      <div className="api-config-header">
        <div className="api-config-title">
          <Key className="icon-gold" size={18} />
          <h3>AI Generation Engine</h3>
        </div>
        <div className={`mode-badge ${apiMode === 'gemini' ? 'mode-gemini' : 'mode-mock'}`}>
          {apiMode === 'gemini' ? 'Gemini 2.5 Active' : 'Simulated AI Mode'}
        </div>
      </div>
      
      <p className="api-config-desc">
        {apiMode === 'gemini' 
          ? 'Generating smart cooking plans using Live Gemini 2.5 Flash API.' 
          : 'Generating smart cooking plans using local intelligence. Paste a Gemini API Key to enable live AI.'}
      </p>

      <div className="api-input-group">
        <div className="input-with-icon">
          <input
            type={showKey ? 'text' : 'password'}
            placeholder="Enter Gemini API Key..."
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            className="api-input"
          />
          <button 
            type="button" 
            onClick={() => setShowKey(!showKey)} 
            className="input-icon-btn"
            title={showKey ? "Hide Key" : "Show Key"}
          >
            {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        
        {isSaved ? (
          <button onClick={handleClear} className="btn-secondary btn-sm">Clear</button>
        ) : (
          <button onClick={handleSave} className="btn-primary btn-sm">Activate</button>
        )}
      </div>

      <div className="api-info-tip">
        <HelpCircle size={14} className="text-muted" />
        <span>Your key is stored only in your browser\'s local storage.</span>
      </div>
    </div>
  );
}
