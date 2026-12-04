import { SOFT_CHERRY } from '../theme/colors';

interface CherryMarkProps {
  className?: string;
  size?: number;
  variant?: 'default' | 'inverted';
}

/**
 * Minimal geometric twin-cherry emblem in flat editorial vector lines.
 */
export function CherryMark({
  className = '',
  size = 24,
  variant = 'default',
}: CherryMarkProps) {
  const berryColor = variant === 'inverted' ? SOFT_CHERRY.cream : SOFT_CHERRY.cherry;
  const stemColor = variant === 'inverted' ? SOFT_CHERRY.powder : SOFT_CHERRY.ink;
  const glintColor = variant === 'inverted' ? SOFT_CHERRY.powder : SOFT_CHERRY.powder;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Curved stems meeting at top */}
      <path
        d="M15.2 4.5C12.8 7.5 10.6 11.4 9.6 15.6"
        stroke={stemColor}
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M15.2 4.5C17.2 8 18.8 11.6 19.3 16.4"
        stroke={stemColor}
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Tiny stylized leaf */}
      <path
        d="M15.2 4.5C17.6 3.7 20.1 4.2 21.5 5.8C19.2 6.8 16.8 6.3 15.2 4.5Z"
        fill={stemColor}
      />
      {/* Left cherry */}
      <circle cx="9.2" cy="18.6" r="5.1" fill={berryColor} />
      <circle cx="7.7" cy="17.1" r="1.15" fill={glintColor} />
      {/* Right cherry */}
      <circle cx="19.1" cy="20.1" r="4.8" fill={berryColor} />
      <circle cx="17.7" cy="18.7" r="1.05" fill={glintColor} />
    </svg>
  );
}
