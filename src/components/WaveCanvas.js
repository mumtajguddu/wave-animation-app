import React, { useRef, useEffect } from 'react';

const WaveCanvas3D = ({ config, isPlaying, audioEnabled }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const timeRef = useRef(0);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);

  const waveFunctions = {
    sine: (x, time, frequency, amplitude) => 
      Math.sin(x * frequency + time) * amplitude,
    
    cosine: (x, time, frequency, amplitude) => 
      Math.cos(x * frequency + time) * amplitude,
    
    triangle: (x, time, frequency, amplitude) => {
      const value = (x * frequency + time) % (2 * Math.PI);
      return (2 * amplitude / Math.PI) * Math.asin(Math.sin(value));
    },
    
    square: (x, time, frequency, amplitude) => 
      Math.sign(Math.sin(x * frequency + time)) * amplitude,
    
    sawtooth: (x, time, frequency, amplitude) => {
      const value = (x * frequency + time) % (2 * Math.PI);
      return (2 * amplitude / Math.PI) * (value - Math.PI);
    },
    
    noise: (x, time, frequency, amplitude) => {
      const value = x * frequency + time;
      return (Math.sin(value) + Math.sin(value * 2.3) + Math.sin(value * 3.1)) * amplitude / 3;
    },
    
    combined: (x, time, frequency, amplitude) => {
      const base = Math.sin(x * frequency + time);
      const harmonic1 = Math.sin(x * frequency * 2 + time * 1.3) * 0.5;
      const harmonic2 = Math.sin(x * frequency * 3 + time * 0.7) * 0.3;
      return (base + harmonic1 + harmonic2) * amplitude;
    },
    
    pulse: (x, time, frequency, amplitude) => {
      const value = (x * frequency + time) % (2 * Math.PI);
      return Math.sin(value) > 0.5 ? amplitude : -amplitude;
    },
    
    custom: (x, time, frequency, amplitude) => {
      const base = Math.sin(x * frequency + time);
      const mod = Math.sin(x * frequency * 0.5 + time * 0.3);
      return base * mod * amplitude;
    },
    
    heart: (x, time, frequency, amplitude) => {
      const scaledX = (x * frequency + time) % (2 * Math.PI);
      const heartWave = Math.sin(scaledX) * Math.sqrt(Math.abs(Math.cos(scaledX))) / 
                       (Math.sin(scaledX) + 1.4) - 2 * Math.sin(scaledX) + 2;
      return heartWave * amplitude * 0.3;
    },

    spiral: (x, time, frequency, amplitude) => {
      const spiral = Math.sin(x * frequency + time) * Math.cos(x * frequency * 0.5 + time);
      return spiral * amplitude;
    },

    fractal: (x, time, frequency, amplitude) => {
      let value = 0;
      for (let i = 1; i <= 4; i++) {
        value += Math.sin(x * frequency * i + time * i) * (1 / i);
      }
      return value * amplitude;
    }
  };

  const initAudio = async () => {
    if (!audioEnabled) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      analyserRef.current.fftSize = 256;
    } catch (error) {
      console.warn('Audio input not available:', error);
    }
  };

  const getAudioData = () => {
    if (!analyserRef.current) return null;
    
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);
    return dataArray;
  };

  const draw3DWave = (ctx, width, height, time, waveIndex) => {
    const { type, amplitude, frequency, colors, waveCount, opacity, lineWidth } = config;
    const waveFunction = waveFunctions[type] || waveFunctions.sine;
    
    const audioData = audioEnabled ? getAudioData() : null;
    
    ctx.beginPath();
    ctx.lineWidth = lineWidth;
    ctx.globalAlpha = opacity;
    ctx.strokeStyle = colors[waveIndex % colors.length];
    
    const segmentWidth = width / 300;
    const perspective = 500;
    const centerY = height / 2;
    
    for (let x = 0; x <= width; x += segmentWidth) {
      let waveAmplitude = amplitude;
      
      // Audio reactivity
      if (audioData && audioData.length > 0) {
        const audioIndex = Math.floor((x / width) * audioData.length);
        waveAmplitude += (audioData[audioIndex] / 255) * 100;
      }
      
      const y = waveFunction(
        x, 
        time * config.speed + waveIndex * Math.PI / waveCount, 
        frequency, 
        waveAmplitude
      ) + centerY;
      
      // 3D perspective effect
      const scale = perspective / (perspective + waveIndex * 50);
      const scaledX = (x - width / 2) * scale + width / 2;
      const scaledY = (y - centerY) * scale + centerY;
      
      if (x === 0) {
        ctx.moveTo(scaledX, scaledY);
      } else {
        ctx.lineTo(scaledX, scaledY);
      }
    }
    
    ctx.stroke();
    
    // Add glow effect
    if (config.glowEffect) {
      ctx.shadowBlur = 15;
      ctx.shadowColor = colors[waveIndex % colors.length];
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear with trail effect
    if (config.trailEffect) {
      ctx.fillStyle = `rgba(10, 10, 30, ${config.trailOpacity || 0.1})`;
      ctx.fillRect(0, 0, width, height);
    } else {
      ctx.fillStyle = 'rgba(10, 10, 30, 1)';
      ctx.fillRect(0, 0, width, height);
    }

    // Set blend mode
    ctx.globalCompositeOperation = config.blendMode || 'source-over';

    // Draw each wave with 3D effect
    for (let i = 0; i < config.waveCount; i++) {
      draw3DWave(ctx, width, height, timeRef.current, i);
    }

    timeRef.current += 0.05;
  };

  useEffect(() => {
    if (audioEnabled) {
      initAudio();
    } else {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    }
  }, [audioEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx = canvas.getContext('2d');
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    let ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      return;
    }

    const render = () => {
      animate();
      animationRef.current = requestAnimationFrame(render);
    };

    animationRef.current = requestAnimationFrame(render);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [config, isPlaying, audioEnabled]);

  return (
    <div className="canvas-3d-container">
      <canvas
        ref={canvasRef}
        className="wave-canvas-3d"
        style={{
          width: '100%',
          height: '100%',
          display: 'block'
        }}
      />
      {audioEnabled && (
        <div className="audio-indicator">
          🎵 Audio Reactive Mode Active
        </div>
      )}
    </div>
  );
};

export default WaveCanvas3D;