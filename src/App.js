import React, { useState, useRef, useEffect } from 'react';
import WaveCanvas3D from './components/WaveCanvas3D';
import ParticleWave from './components/ParticleWave';
import InteractiveWave from './components/InteractiveWave';
import ControlPanel from './components/ControlPanel';
import PresetManager from './components/PresetManager';
import ErrorBoundary from './components/ErrorBoundary';
import './styles/App.css';

const App = () => {
  const [waveConfig, setWaveConfig] = useState({
    type: 'sine',
    waveCount: 3,
    speed: 1,
    amplitude: 50,
    frequency: 0.02,
    colors: ['#4facfe', '#00f2fe', '#43e97b'],
    opacity: 0.8,
    lineWidth: 3,
    trailEffect: true,
    blendMode: 'normal'
  });

  const [viewMode, setViewMode] = useState('3d'); // '3d', 'particle', 'interactive'
  const [isPlaying, setIsPlaying] = useState(true);
  const [presets, setPresets] = useState([]);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const handleConfigChange = (newConfig) => {
    setWaveConfig(prev => ({ ...prev, ...newConfig }));
  };

  const savePreset = (name) => {
    const newPreset = {
      id: Date.now(),
      name,
      config: { ...waveConfig },
      timestamp: new Date().toISOString()
    };
    setPresets(prev => [...prev, newPreset]);
  };

  const loadPreset = (preset) => {
    setWaveConfig(preset.config);
  };

  const deletePreset = (id) => {
    setPresets(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🌊 Advanced Wave Animation Studio</h1>
          <p>Next-generation wave visualization with 3D effects, particles, and interactivity</p>
        </div>
        
        <div className="view-controls">
          <button 
            className={`view-btn ${viewMode === '3d' ? 'active' : ''}`}
            onClick={() => setViewMode('3d')}
          >
            🎮 3D Waves
          </button>
          <button 
            className={`view-btn ${viewMode === 'particle' ? 'active' : ''}`}
            onClick={() => setViewMode('particle')}
          >
            ✨ Particle Waves
          </button>
          <button 
            className={`view-btn ${viewMode === 'interactive' ? 'active' : ''}`}
            onClick={() => setViewMode('interactive')}
          >
            🖱️ Interactive
          </button>
        </div>
      </header>
      
      <div className="app-container">
        <ErrorBoundary>
          <div className="canvas-container">
            {viewMode === '3d' && (
              <WaveCanvas3D 
                config={waveConfig}
                isPlaying={isPlaying}
                audioEnabled={audioEnabled}
              />
            )}
            {viewMode === 'particle' && (
              <ParticleWave 
                config={waveConfig}
                isPlaying={isPlaying}
              />
            )}
            {viewMode === 'interactive' && (
              <InteractiveWave 
                config={waveConfig}
                isPlaying={isPlaying}
              />
            )}
          </div>
        </ErrorBoundary>
        
        <div className="sidebar">
          <ControlPanel
            config={waveConfig}
            onConfigChange={handleConfigChange}
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            audioEnabled={audioEnabled}
            onAudioToggle={() => setAudioEnabled(!audioEnabled)}
          />
          
          <PresetManager
            presets={presets}
            onSavePreset={savePreset}
            onLoadPreset={loadPreset}
            onDeletePreset={deletePreset}
            currentConfig={waveConfig}
          />
        </div>
      </div>

      <footer className="app-footer">
        <p>Designed by <span className="author-name">Mumtaj_Guudu</span> | Advanced Wave Animation System</p>
      </footer>
    </div>
  );
};

export default App;