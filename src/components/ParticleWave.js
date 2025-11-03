import React, { useRef, useEffect } from 'react';

const ParticleWave = ({ config, isPlaying }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const timeRef = useRef(0);
  const particlesRef = useRef([]);

  class Particle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.originalY = y;
      this.color = color;
      this.size = Math.random() * 3 + 1;
      this.speed = Math.random() * 0.5 + 0.1;
      this.angle = Math.random() * Math.PI * 2;
      this.amplitude = Math.random() * 20 + 10;
    }

    update(time, frequency, waveFunction) {
      this.angle += this.speed * 0.05;
      const wave = waveFunction(this.x, time, frequency, this.amplitude);
      this.y = this.originalY + wave;
      
      // Add some horizontal movement
      this.x += Math.sin(this.angle) * 0.5;
    }

    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = config.opacity || 0.8;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Add glow effect
      if (config.glowEffect) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
      }
      ctx.restore();
    }
  }

  const waveFunctions = {
    sine: (x, time, frequency, amplitude) => 
      Math.sin(x * frequency + time) * amplitude,
    
    cosine: (x, time, frequency, amplitude) => 
      Math.cos(x * frequency + time) * amplitude,
    
    spiral: (x, time, frequency, amplitude) => {
      return Math.sin(x * frequency + time) * Math.cos(x * frequency * 0.5 + time) * amplitude;
    }
  };

  const initParticles = (width, height) => {
    const particles = [];
    const particleCount = Math.min(config.waveCount * 100, 2000);
    
    for (let i = 0; i < particleCount; i++) {
      const x = Math.random() * width;
      const y = height / 2 + (Math.random() - 0.5) * 100;
      const colorIndex = Math.floor(Math.random() * config.colors.length);
      particles.push(new Particle(x, y, config.colors[colorIndex]));
    }
    
    particlesRef.current = particles;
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

    const waveFunction = waveFunctions[config.type] || waveFunctions.sine;

    // Update and draw particles
    particlesRef.current.forEach(particle => {
      particle.update(timeRef.current, config.frequency, waveFunction);
      particle.draw(ctx);
    });

    timeRef.current += 0.05;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles(canvas.width, canvas.height);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => window.removeEventListener('resize', resizeCanvas);
  }, [config.waveCount, config.colors]);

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
  }, [config, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      style={{
        width: '100%',
        height: '100%',
        display: 'block'
      }}
    />
  );
};

export default ParticleWave;
