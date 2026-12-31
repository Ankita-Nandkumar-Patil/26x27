interface GuillocheHeaderProps {
  compact?: boolean;
  certNo?: string;
}

export function GuillocheHeader({
  compact = false,
  certNo = '26X27-2027-GUEST',
}: GuillocheHeaderProps) {
  return (
    <div className="relative w-full bg-[#0D6E6E] text-[#FAF6EB] overflow-hidden border-b-[2px] border-[#0D6E6E]">
      {/* Intricate repeating geometric rosette / wave guilloche SVG background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 480 120"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="guillocheRosette"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            {/* Interlocking sine waves */}
            <path
              d="M0 24 Q12 2 24 24 T48 24"
              fill="none"
              stroke="#FAF6EB"
              strokeWidth="0.9"
            />
            <path
              d="M0 24 Q12 46 24 24 T48 24"
              fill="none"
              stroke="#FFB703"
              strokeWidth="0.8"
            />
            <path
              d="M0 12 Q12 0 24 12 T48 12"
              fill="none"
              stroke="#FAF6EB"
              strokeWidth="0.45"
              opacity="0.7"
            />
            <path
              d="M0 36 Q12 48 24 36 T48 36"
              fill="none"
              stroke="#FAF6EB"
              strokeWidth="0.45"
              opacity="0.7"
            />
            {/* Geometric rosette emblem */}
            <circle
              cx="24"
              cy="24"
              r="11"
              fill="none"
              stroke="#FAF6EB"
              strokeWidth="0.65"
            />
            <circle
              cx="24"
              cy="24"
              r="7"
              fill="none"
              stroke="#FFB703"
              strokeWidth="0.75"
              strokeDasharray="2 2"
            />
            <path
              d="M24 11 L27 21 L37 24 L27 27 L24 37 L21 27 L11 24 L21 21 Z"
              fill="none"
              stroke="#FAF6EB"
              strokeWidth="0.6"
              opacity="0.85"
            />
            <circle cx="24" cy="24" r="2" fill="#FFB703" />
          </pattern>
        </defs>
        <rect width="480" height="120" fill="url(#guillocheRosette)" />
      </svg>

      {/* Top micro security strip */}
      {!compact && (
        <div className="relative border-b border-[#FFB703]/45 px-3 py-1 flex items-center justify-between gap-2 font-mono text-[8px] sm:text-[9px] tracking-[0.15em] uppercase text-[#FFB703]">
          <span className="whitespace-nowrap">EST. 01 JAN 2027</span>
          <span className="whitespace-nowrap text-[#FAF6EB]/90">26 × 27 • SECURITY BOND</span>
        </div>
      )}

      {/* Main Banner Typography */}
      <div
        className={`relative flex flex-col items-center justify-center text-center ${
          compact ? 'px-2 py-2 gap-1' : 'py-5 px-4 gap-2'
        }`}
      >
        <div
          className={`whitespace-nowrap font-mono font-bold uppercase text-[#FFB703] ${
            compact
              ? 'text-[7.5px] tracking-[0.14em]'
              : 'text-[10px] sm:text-xs tracking-[0.2em]'
          }`}
        >
          — OFFICIAL NOVELTY BOND —
        </div>
        <h3
          className={`whitespace-nowrap font-extrabold tracking-wider text-white text-center uppercase leading-tight ${
            compact ? 'text-[11px]' : 'text-base sm:text-xl'
          }`}
        >
          2027 PAKKA PROMISE
        </h3>

        {/* Stamped Serial Number Box */}
        {!compact && (
          <div className="whitespace-nowrap inline-block max-w-full overflow-hidden text-ellipsis px-3 py-1 text-[10px] sm:text-xs font-mono font-bold bg-[#FAF6EB] text-[#0D6E6E] border border-[#FFB703] shadow-[2px_2px_0px_rgba(17,17,17,0.45)] tracking-wider uppercase">
            CERT NO: {certNo}
          </div>
        )}
      </div>

      {/* Ornamental scalloped lower edge */}
      <svg
        className="w-full h-2.5 block bg-[#FAF6EB]"
        viewBox="0 0 480 12"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,0 L480,0 L480,4 Q465,12 450,4 T420,4 T390,4 T360,4 T330,4 T300,4 T270,4 T240,4 T210,4 T180,4 T150,4 T120,4 T90,4 T60,4 T30,4 T0,4 Z"
          fill="#0D6E6E"
        />
      </svg>
    </div>
  );
}
