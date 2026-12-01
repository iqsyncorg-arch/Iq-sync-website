import React from 'react';

/**
 * IQ Sync Logo Component
 * Renders brand logo image.
 */
export default function Logo({ size = 'medium', className = '' }) {
  const heights = {
    small: 28,
    medium: 38,
    large: 48,
    xl: 60
  };

  const currentHeight = typeof size === 'number' ? size : (heights[size] || 38);

  return (
    <div className={`logo-container inline-flex items-center select-none ${className}`} style={{ height: `${currentHeight}px` }}>
      <img
        src="https://res.cloudinary.com/dq6gr5zjc/image/upload/v1784640023/Screenshot_2026-07-21_at_1.47.04_PM_gliyl0.png"
        alt="IQ Sync Logo"
        style={{ height: `${currentHeight}px` }}
        className="w-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
      />
    </div>
  );
}

