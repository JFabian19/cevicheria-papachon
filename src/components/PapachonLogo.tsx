import React from 'react';

interface PapachonLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const PapachonLogo: React.FC<PapachonLogoProps> = ({ className = '', size = 'md' }) => {
  const scale = size === 'sm' ? 0.7 : size === 'lg' ? 1.3 : 1;
  const dimension = 180 * scale;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 240 240"
        className="w-full h-full drop-shadow-xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <path
            id="textArcTop"
            d="M 35 120 A 85 85 0 0 1 205 120"
            fill="none"
          />
          <path
            id="textArcBottom"
            d="M 205 120 A 85 85 0 0 1 35 120"
            fill="none"
          />
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D77F" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#AA820A" />
          </linearGradient>
        </defs>

        {/* Outer Dark Circle Container */}
        <circle cx="120" cy="120" r="115" fill="#12161A" stroke="#2D3748" strokeWidth="2" />

        {/* Double Circular Rings (Outer & Inner white-gray borders) */}
        <circle cx="120" cy="120" r="102" fill="none" stroke="#E2E8F0" strokeWidth="3" opacity="0.9" />
        <circle cx="120" cy="120" r="96" fill="none" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="6 3" opacity="0.6" />

        {/* Upper Arc Text: CEVICHERIA */}
        <text fill="#FFFFFF" fontSize="18" fontWeight="900" letterSpacing="5" fontFamily="Montserrat, sans-serif">
          <textPath href="#textArcTop" startOffset="50%" textAnchor="middle">
            CEVICHERIA
          </textPath>
        </text>

        {/* Lower Arc Text: RESTAURANT */}
        <text fill="#E2E8F0" fontSize="17" fontWeight="800" letterSpacing="6" fontFamily="Montserrat, sans-serif">
          <textPath href="#textArcBottom" startOffset="50%" textAnchor="middle">
            RESTAURANT
          </textPath>
        </text>

        {/* Accent lines under Papachón (matching exact 2 vertical lines at bottom-left in original image) */}
        <g stroke="url(#goldGradient)" strokeWidth="3.5" strokeLinecap="round">
          <line x1="72" y1="152" x2="78" y2="168" />
          <line x1="82" y1="152" x2="88" y2="168" />
        </g>

        {/* Center Golden Cursive Text: Papachón */}
        <text
          x="120"
          y="136"
          textAnchor="middle"
          fill="url(#goldGradient)"
          fontSize="48"
          fontFamily="'Pacifico', 'Yellowtail', cursive"
          style={{
            filter: 'drop-shadow(2px 3px 4px rgba(0,0,0,0.8))',
            fontWeight: 'normal'
          }}
        >
          Papachón
        </text>
      </svg>
    </div>
  );
};
