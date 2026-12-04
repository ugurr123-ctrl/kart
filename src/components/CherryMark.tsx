import { SOFT_CHERRY } from '../theme/colors';

interface CherryMarkProps {
  className?: string;
  size?: number;
  variant?: 'default' | 'inverted';
}

/**
 * Bespoke sculpted twin-cherry brand emblem in flat Soft Cherry editorial geometry.
 */
export function CherryMark({
  className = '',
  size = 24,
  variant = 'default',
}: CherryMarkProps) {
  const berryColor = variant === 'inverted' ? SOFT_CHERRY.cream : SOFT_CHERRY.cherry;
  const stemColor = variant === 'inverted' ? SOFT_CHERRY.powder : SOFT_CHERRY.ink;
  const leafColor = variant === 'inverted' ? SOFT_CHERRY.powder : SOFT_CHERRY.ink;
  const glintColor = SOFT_CHERRY.powder;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Arching twin stems converging at a crisp apex */}
      <path
        d="M17.4 5.2C14.3 8.4 11.9 12.8 10.8 17.6"
        stroke={stemColor}
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      <path
        d="M17.4 5.2C19.8 9.1 21.6 13.5 22.1 18.9"
        stroke={stemColor}
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      {/* Pointed botanical leaf */}
      <path
        d="M17.4 5.2C20.3 3.9 23.4 4.5 25.4 6.7C22.6 8.2 19.5 7.6 17.4 5.2Z"
        fill={leafColor}
      />
      {/* Left sculpted cherry */}
      <path
        d="M10.7 16.4C9.6 16.4 8.9 16.9 8.3 17.5C7.7 16.9 6.9 16.6 6 16.8C3.9 17.2 3 19.5 3.5 22C4.1 24.6 6.5 26.4 9.3 26.3C12.1 26.2 14.6 24.2 14.9 21.4C15.1 18.7 13.2 16.4 10.7 16.4Z"
        fill={berryColor}
      />
      <circle cx="7" cy="20.2" r="1.2" fill={glintColor} />
      {/* Right sculpted cherry */}
      <path
        d="M22.7 17.9C21.7 17.9 20.9 18.3 20.4 18.9C19.8 18.4 19.1 18.1 18.2 18.3C16.2 18.7 15.4 20.9 15.9 23.2C16.5 25.6 18.7 27.3 21.3 27.2C24 27.1 26.2 25.2 26.5 22.6C26.7 20.1 25 18 22.7 17.9Z"
        fill={berryColor}
      />
      <circle cx="19.1" cy="21.6" r="1.1" fill={glintColor} />
    </svg>
  );
}
