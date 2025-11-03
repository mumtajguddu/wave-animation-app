import React from 'react';

const ControlPanel = ({ 
  config, 
  onConfigChange, 
  isPlaying, 
  onPlayPause, 
  audioEnabled, 
  onAudioToggle 
}) => {
  const waveTypes = [
    { value: 'sine', label: 'Sine Wave', emoji: '🌊' },
    { value: 'cosine', label: 'Cosine Wave', emoji: '🌀' },
    { value: 'triangle', label: 'Triangle Wave', emoji: '🔺' },
    { value: 'square', label: 'Square Wave', emoji: '⬜' },
    { value: 'sawtooth', label: 'Sawtooth Wave', emoji: '🔻' },
    { value: 'noise', label: 'Noise Wave', emoji: '🌫️' },
    { value: 'combined', label: 'Combined Waves', emoji: '✨' },
    { value: 'pulse', label: 'Pulse Wave', emoji: '💓' },
    { value: 'custom', label: 'Custom Wave', emoji: '🎨' },
    { value: 'heart', label: 'Heart Wave', emoji: '❤️' },
    { value: 'spiral', label: 'Spiral Wave', emoji: '🌪️' },
    { value: 'fractal', label: 'Fractal Wave', emoji: '❄️' },
    { value: 'ripple', label: 'Ripple Wave', emoji: '💧' }
  ];

  const blendModes = [
    'normal', 'multiply', 'screen', 'overlay',
    'lighten', 'darken', 'color-dodge', 'color-burn'
  ];

  const colorPresets = [
    ['#4facfe', '#00f2fe', '#43e97b', '#a8edea'],
    ['#fa709a', '#fee140', '#ff6b6b', '#ffa726'],
    ['#a8edea', '#fed6e3', '#667eea', '#764ba2'],
    ['#d299c2', '#fef9d7', '#89f7fe', '#66a6ff'],
    ['#ff6b6b', '#ffa726', '#66bb6a', '#42a5f5'],
    ['#f093fb', '#f5576c', '#4facfe', '#43e97b']
  ];

  const handleColorChange = (index, color) => {
    const newColors = [...config.colors];
    newColors[index] = color;
    onConfigChange({ colors: newColors });
  };

  const applyColorPreset = (preset) => {
    onConfigChange({ colors: preset });
  };

  const addColor = () => {
    if (config.colors.length < 6) {
      onConfigChange({ colors: [...config.colors, '#ffffff'] });
    }
  };

  const removeColor = (index) => {
    if (config.colors.length > 1) {
      const newColors = config.colors.filter((_, i) => i !== index);
      onConfigChange({ colors: newColors });
    }
  };

  return (
    <div className="control-panel">
      <div className="control-group">
        <h3>🎮 Animation Controls</h3>
        
        <div className="control-row">
          <button 
            className={`play-pause-btn ${isPlaying ? 'pause' : 'play'}`}
            onClick={onPlayPause}
          >
            {isPlaying ? '⏸️ Pause' : '▶️ Play'}
          </button>
          
          <button 
            className={`audio-btn ${audioEnabled ? 'active' : ''}`}
            onClick={onAudioToggle}
          >
            {audioEnabled ? '🔊 Audio On' : '🔇 Audio Off'}
          </button>
        </div>
      </div>

      <div className="control-group">
        <h3>🌊 Wave Properties</h3>
        
        <div className="control-row">
          <label>Wave Type</label>
          <select 
            value={config.type}
            onChange={(e) => onConfigChange({ type: e.target.value })}
            className="wave-type-select"
          >
            {waveTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.emoji} {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className="control-row">
          <label>Number of Waves: {config.waveCount}</label>
          <input
            type="range"
            min="1"
            max="8"
            value={config.waveCount}
            onChange={(e) => onConfigChange({ waveCount: parseInt(e.target.value) })}
          />
        </div>

        <div className="control-row">
          <label>Amplitude: {config.amplitude}</label>
          <input
            type="range"
            min="10"
            max="200"
            value={config.amplitude}
            onChange={(e) => onConfigChange({ amplitude: parseInt(e.target.value) })}
          />
        </div>

        <div className="control-row">
          <label>Frequency: {config.frequency.toFixed(3)}</label>
          <input
            type="range"
            min="0.001"
            max="0.1"
            step="0.001"
            value={config.frequency}
            onChange={(e) => onConfigChange({ frequency: parseFloat(e.target.value) })}
          />
        </div>

        <div className="control-row">
          <label>Speed: {config.speed}</label>
          <input
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={config.speed}
            onChange={(e) => onConfigChange({ speed: parseFloat(e.target.value) })}
          />
        </div>

        <div className="control-row">
          <label>Opacity: {config.opacity}</label>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={config.opacity}
            onChange={(e) => onConfigChange({ opacity: parseFloat(e.target.value) })}
          />
        </div>

        <div className="control-row">
          <label>Line Width: {config.lineWidth}</label>
          <input
            type="range"
            min="1"
            max="10"
            value={config.lineWidth}
            onChange={(e) => onConfigChange({ lineWidth: parseInt(e.target.value) })}
          />
        </div>
      </div>

      <div className="control-group">
        <h3>⚡ Effects</h3>
        
        <div className="control-row checkbox-row">
          <label>
            <input
              type="checkbox"
              checked={config.trailEffect}
              onChange={(e) => onConfigChange({ trailEffect: e.target.checked })}
            />
            Trail Effect
          </label>
        </div>

        <div className="control-row checkbox-row">
          <label>
            <input
              type="checkbox"
              checked={config.glowEffect}
              onChange={(e) => onConfigChange({ glowEffect: e.target.checked })}
            />
            Glow Effect
          </label>
        </div>

        <div className="control-row">
          <label>Blend Mode</label>
          <select 
            value={config.blendMode}
            onChange={(e) => onConfigChange({ blendMode: e.target.value })}
          >
            {blendModes.map(mode => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="control-group">
        <h3>🎨 Color Settings</h3>
        
        <div className="color-controls">
          {config.colors.map((color, index) => (
            <div key={index} className="color-input">
              <label>Wave {index + 1}</label>
              <input
                type="color"
                value={color}
                onChange={(e) => handleColorChange(index, e.target.value)}
              />
              {config.colors.length > 1 && (
                <button 
                  className="remove-color-btn"
                  onClick={() => removeColor(index)}
                >
                  ×
                </button>
              )}
            </div>
          ))}
          
          {config.colors.length < 6 && (
            <button className="add-color-btn" onClick={addColor}>
              +
            </button>
          )}
        </div>

        <div className="color-presets">
          <label>Color Presets</label>
          <div className="preset-buttons">
            {colorPresets.map((preset, index) => (
              <button
                key={index}
                className="preset-btn"
                onClick={() => applyColorPreset(preset)}
                style={{
                  background: `linear-gradient(45deg, ${preset.join(', ')})`
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="control-footer">
        <p>Designed by <span className="author-name">Mumtaj_Guudu</span></p>
      </div>
    </div>
  );
};

export default ControlPanel;