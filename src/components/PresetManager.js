import React, { useState } from 'react';

const PresetManager = ({ presets, onSavePreset, onLoadPreset, onDeletePreset, currentConfig }) => {
  const [presetName, setPresetName] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);

  const handleSave = () => {
    if (presetName.trim()) {
      onSavePreset(presetName.trim());
      setPresetName('');
      setShowSaveDialog(false);
    }
  };

  const defaultPresets = [
    {
      id: 'ocean',
      name: 'Ocean Waves',
      config: {
        type: 'sine',
        waveCount: 4,
        speed: 0.8,
        amplitude: 60,
        frequency: 0.015,
        colors: ['#4facfe', '#00f2fe', '#43e97b', '#a8edea'],
        opacity: 0.7,
        trailEffect: true
      }
    },
    {
      id: 'neon',
      name: 'Neon Pulse',
      config: {
        type: 'pulse',
        waveCount: 3,
        speed: 2,
        amplitude: 80,
        frequency: 0.03,
        colors: ['#ff6b6b', '#ffa726', '#66bb6a'],
        opacity: 0.9,
        glowEffect: true
      }
    },
    {
      id: 'cosmic',
      name: 'Cosmic Energy',
      config: {
        type: 'fractal',
        waveCount: 5,
        speed: 1.5,
        amplitude: 45,
        frequency: 0.025,
        colors: ['#667eea', '#764ba2', '#f093fb', '#f5576c'],
        opacity: 0.8,
        trailEffect: true
      }
    }
  ];

  const allPresets = [...defaultPresets, ...presets];

  return (
    <div className="preset-manager">
      <h3>🎨 Preset Manager</h3>
      
      <div className="preset-actions">
        <button 
          className="save-preset-btn"
          onClick={() => setShowSaveDialog(true)}
        >
          💾 Save Current
        </button>
      </div>

      {showSaveDialog && (
        <div className="save-dialog">
          <input
            type="text"
            placeholder="Preset name..."
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSave()}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setShowSaveDialog(false)}>Cancel</button>
        </div>
      )}

      <div className="presets-grid">
        {allPresets.map(preset => (
          <div key={preset.id} className="preset-card">
            <div className="preset-info">
              <h4>{preset.name}</h4>
              <p>Waves: {preset.config.waveCount} | Type: {preset.config.type}</p>
            </div>
            <div className="preset-actions">
              <button 
                className="load-btn"
                onClick={() => onLoadPreset(preset)}
              >
                📥 Load
              </button>
              {!preset.id.startsWith('default') && (
                <button 
                  className="delete-btn"
                  onClick={() => onDeletePreset(preset.id)}
                >
                  🗑️
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PresetManager;