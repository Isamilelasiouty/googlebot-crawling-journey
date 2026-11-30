'use client';

import React from 'react';

interface GooglebotCrawlerProps {
  size?: number;
  status?: 'idle' | 'fetching' | 'parsing' | 'extracting' | 'alert' | 'success';
  className?: string;
  showRays?: boolean;
}

export const GooglebotCrawler: React.FC<GooglebotCrawlerProps> = ({
  size = 64,
  status = 'fetching',
  className = '',
  showRays = true,
}) => {
  const statusColorMap = {
    idle: '#8A92A0',
    fetching: '#38BDF8', // cyan
    parsing: '#A855F7', // purple
    extracting: '#C4F041', // lime
    alert: '#EF4444', // red
    success: '#10B981', // emerald
  };

  const activeColor = statusColorMap[status];

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Googlebot crawler drone in ${status} status`}
    >
      {/* Outer Pulse Beacon */}
      <div
        className="absolute inset-0 rounded-full animate-ping opacity-25"
        style={{ backgroundColor: activeColor }}
      />

      {/* Rotating Targeting Rings */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full animate-[spin_12s_linear_infinite]"
      >
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke={activeColor}
          strokeWidth="1.5"
          strokeDasharray="8 6 2 6"
          strokeOpacity="0.6"
        />
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke={activeColor}
          strokeWidth="1"
          strokeDasharray="4 8"
          strokeOpacity="0.4"
        />
      </svg>

      {/* Sensory Rays if active */}
      {showRays && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-1.5 h-16 bg-gradient-to-t from-transparent via-current to-transparent opacity-40 animate-pulse"
            style={{ color: activeColor }}
          />
          <div
            className="w-16 h-1.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-40 animate-pulse"
            style={{ color: activeColor }}
          />
        </div>
      )}

      {/* Core Drone Body */}
      <div className="absolute w-3/5 h-3/5 rounded-full bg-zinc-950 border-2 border-zinc-700 flex items-center justify-center shadow-lg">
        {/* Optical Sensor Center */}
        <div
          className="w-1/2 h-1/2 rounded-full transition-colors duration-500 shadow-[0_0_12px_currentColor]"
          style={{
            backgroundColor: activeColor,
            color: activeColor,
          }}
        />
      </div>

      {/* Status indicator badge */}
      <span className="sr-only">Googlebot status: {status}</span>
    </div>
  );
};
