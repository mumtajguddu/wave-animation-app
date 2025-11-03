// Utility functions for wave calculations
export const calculateWavePoint = (type, x, time, frequency, amplitude) => {
  switch (type) {
    case 'sine':
      return Math.sin(x * frequency + time) * amplitude;
    case 'cosine':
      return Math.cos(x * frequency + time) * amplitude;
    case 'triangle':
      const value = (x * frequency + time) % (2 * Math.PI);
      return (2 * amplitude / Math.PI) * Math.asin(Math.sin(value));
    case 'square':
      return Math.sign(Math.sin(x * frequency + time)) * amplitude;
    default:
      return Math.sin(x * frequency + time) * amplitude;
  }
};

export const generateGradient = (ctx, width, height, colors) => {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  colors.forEach((color, index) => {
    gradient.addColorStop(index / (colors.length - 1), color);
  });
  return gradient;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
