import { useId } from 'react';

interface PakkaStampSealProps {
  variant: 'witness' | 'self' | 'signed';
  className?: string;
}

const FONT = 'Space Grotesk, sans-serif';

export function PakkaStampSeal({ variant, className = '' }: PakkaStampSealProps) {
  const uid = useId().replace(/:/g, '');
  const topPathId = `top-${uid}`;
  const bottomPathId = `bottom-${uid}`;

  const isSigned = variant === 'signed';
  const color = isSigned ? '#1E40AF' : '#B91C1C';
  const tilt = isSigned ? -6 : -12;
  const topText = isSigned
    ? 'OFFICIAL PROMISOR'
    : variant === 'self'
      ? 'SELF-ATTESTED'
      : 'WITNESS VERIFIED';
  const bottomText = isSigned ? '31 • DEC • 2026' : '01 • JAN • 2027';
  const bannerText = isSigned ? 'SIGNED' : '★ PAKKA PROMISE ★';

  return (
    <div
      className={`select-none pointer-events-none ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 220 220"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible', display: 'block' }}
      >
        <defs>
          <path id={topPathId} d="M 24,110 A 86,86 0 0,1 196,110" fill="none" />
          <path id={bottomPathId} d="M 28,124 A 82,82 0 0,0 192,124" fill="none" />
        </defs>

        <g>
          <circle cx="110" cy="110" r="102" fill="none" stroke={color} strokeWidth="5" />
          <circle
            cx="110"
            cy="110"
            r="92"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          <circle cx="110" cy="110" r="64" fill="none" stroke={color} strokeWidth="2.5" />

          <text
            fill={color}
            fontSize="16"
            fontWeight="900"
            letterSpacing="1.5"
            fontFamily={FONT}
          >
            <textPath href={`#${topPathId}`} xlinkHref={`#${topPathId}`} startOffset="50%" textAnchor="middle">
              {topText}
            </textPath>
          </text>

          <text
            fill={color}
            fontSize="16"
            fontWeight="900"
            letterSpacing="1.5"
            fontFamily={FONT}
          >
            <textPath href={`#${bottomPathId}`} xlinkHref={`#${bottomPathId}`} startOffset="50%" textAnchor="middle">
              {bottomText}
            </textPath>
          </text>

          <rect
            x="12"
            y="88"
            width="196"
            height="44"
            rx="6"
            fill="#FAF6EB"
            stroke={color}
            strokeWidth="4"
          />
          <text
            x="110"
            y="117"
            textAnchor="middle"
            fill={color}
            fontSize="17"
            fontWeight="900"
            letterSpacing="1.5"
            fontFamily={FONT}
          >
            {bannerText}
          </text>
        </g>
      </svg>
    </div>
  );
}
