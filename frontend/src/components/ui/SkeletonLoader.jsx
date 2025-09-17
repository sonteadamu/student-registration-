import React from 'react';

const SkeletonLoader = ({ className = '', lines = 3 }) => {
  const containerStyle = {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    ...parseClassName(className),
  };

  const skeletonStyle = (index, isLast) => ({
    borderRadius: '0.375rem',
    backgroundColor: '#e5e7eb',
    width: isLast ? '75%' : '100%',
    height: index === 0 ? '1.5rem' : '1rem',
    marginBottom: '0.5rem',
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: '#374151',
    },
  });

  // Simple className parser for basic Tailwind classes
  function parseClassName(className) {
    const styles = {};
    const classes = className.split(' ');
    
    classes.forEach(cls => {
      if (cls.includes('w-')) {
        const width = cls.replace('w-', '');
        if (width === 'full') styles.width = '100%';
        else if (width.includes('/')) {
          const [num, den] = width.split('/');
          styles.width = `${(parseInt(num) / parseInt(den)) * 100}%`;
        }
      }
      if (cls.includes('mx-auto')) {
        styles.marginLeft = 'auto';
        styles.marginRight = 'auto';
      }
      if (cls.includes('mb-')) {
        const margin = cls.replace('mb-', '');
        styles.marginBottom = `${parseInt(margin) * 0.25}rem`;
      }
    });
    
    return styles;
  }

  // Keyframes for pulse animation
  const pulseKeyframes = `
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `;

  return (
    <>
      <style>{pulseKeyframes}</style>
      <div style={containerStyle}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            style={{
              ...skeletonStyle(i, i === lines - 1),
              backgroundColor: window.matchMedia('(prefers-color-scheme: dark)').matches ? '#374151' : '#e5e7eb',
            }}
          />
        ))}
      </div>
    </>
  );
};

export default SkeletonLoader;