interface LogoMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function LogoMark({
  className = 'w-8 h-8',
  variant = 'light',
}: LogoMarkProps) {
  const isDarkSurface = variant === 'dark';
  const containerFill = isDarkSurface ? '#16A6B6' : '#12304A';
  const dropFill = isDarkSurface ? '#FFFFFF' : '#16A6B6';
  const waveStroke = isDarkSurface ? '#12304A' : '#FFFFFF';
  const glintStroke = isDarkSurface ? '#16A6B6' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Structured tank/vessel rounded frame */}
      <rect x="1" y="1" width="30" height="30" rx="8" fill={containerFill} />
      <rect
        x="2.25"
        y="2.25"
        width="27.5"
        height="27.5"
        rx="6.75"
        stroke="#FFFFFF"
        strokeOpacity={isDarkSurface ? 0.25 : 0.14}
        strokeWidth="1"
      />

      {/* Precision water droplet */}
      <path
        d="M16 5.75C16 5.75 9.25 13.2 9.25 18.25C9.25 21.9779 12.2721 25 16 25C19.7279 25 22.75 21.9779 22.75 18.25C22.75 13.2 16 5.75 16 5.75Z"
        fill={dropFill}
      />

      {/* Clean interior water-level wave */}
      <path
        d="M11.6 18.65C12.95 17.65 14.35 17.65 15.95 18.65C17.55 19.65 18.95 19.65 20.4 18.65"
        stroke={waveStroke}
        strokeWidth="1.85"
        strokeLinecap="round"
      />

      {/* Subtle clean water glint */}
      <path
        d="M12.6 15.1C13 13.75 13.75 12.45 14.65 11.4"
        stroke={glintStroke}
        strokeOpacity="0.85"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
