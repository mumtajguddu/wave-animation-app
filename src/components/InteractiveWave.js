import React, { useRef, useEffect, useState } from 'react';

const InteractiveWave = ({ config, isPlaying }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const timeRef = useRef(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  const waveFunctions = {
    sine: (x, time, frequency, amplitude, interaction = 0) => 
      Math.sin(x * frequency + time + interaction) * amplitude,
    
    ripple: (x, time, frequency, amplitude, interaction = 0) => {
      const distance = Math.abs(x - mousePos.x);
      const ripple = Math.sin(distance * frequency - time) * amplitude;
      const interactionEffect = interaction * Math.exp(-distance * 0.01);
      return ripple + interactionEffect;
    }
  };

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setIsInteracting(true);
  };

  const handleMouseLeave = () => {
    setIsInteracting(false);
  };

  const calculateInteraction = (x, time) => {
    if (!isInteracting) return 0;
    
    const distance = Math.sqrt(Math.pow(x - mousePos.x, 2));
    const interactionStrength = Math.max(0, 1 - distance / 200);
    
    return Math.sin(time * 10 + distance * 0.1) * interactionStrength * 50;
  };

  const drawInteractiveWave = (ctx, width, height, time, waveIndex) => {
    const { type, amplitude, frequency, colors, waveCount } = config;
    const waveFunction = waveFunctions[type] || waveFunctions.sine;
    
    ctx.beginPath();
    ctx.lineWidth = config.lineWidth || 3;
    ctx.strokeStyle = colors[waveIndex % colors.length];
    ctx.globalAlpha = config.opacity || 0.8;
    
    const segmentWidth = width / 200;
    
    for (let x = 0; x <= width; x += segmentWidth) {
      const interaction = calculateInteraction(x, time);
      
      const y = waveFunction(
        x, 
        time * config.speed + waveIndex * Math.PI / waveCount, 
        frequency, 
        amplitude,
        interaction
      ) + height / 2;
      
      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    
    ctx.stroke();
    
    // Draw interaction point
    if (isInteracting) {
      ctx.save();
      ctx.fillStyle = '#ff6b6b';
      ctx.beginPath();
      ctx.arc(mousePos.x, mousePos.y, 8, 0, Math.PI * 2);
      ctx.fill();
      
      // Ripple effect
      ctx.strokeStyle = '#ff6b6b';
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.6;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(mousePos.x, mousePos.y, 20 * i + (time * 50) % 20, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = 'rgba(10, 10, 30, 0.1)';
    ctx.fillRect(0, 0, width, height);

    // Draw interactive waves
    for (let i = 0; i < config.waveCount; i++) {
      drawInteractiveWave(ctx, width, height, timeRef.current, i);
    }

    timeRef.current += 0.05;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Add event listeners
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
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
  }, [config, isPlaying, mousePos, isInteracting]);

  return (
    <div className="interactive-container">
      <canvas
        ref={canvasRef}
        className="interactive-canvas"
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          cursor: 'crosshair'
        }}
      />
      <div className="interaction-hint">
        🖱️ Move your mouse to interact with the waves
      </div>
    </div>
  );
};

export default InteractiveWave;