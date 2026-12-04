import { SOFT_CHERRY } from '../theme/colors';
import { CherryMark } from './CherryMark';

interface BrandLogoProps {
  className?: string;
  markSize?: number;
}

/**
 * Primary 33 DEEP. brand lockup pairing the cherry seal emblem with editorial wordmark.
 */
export function BrandLogo({ className = '', markSize = 30 }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <span
        className="inline-flex shrink-0 items-center justify-center rounded-[10px]"
        style={{
          width: markSize,
          height: markSize,
          backgroundColor: SOFT_CHERRY.cherry,
          boxShadow: '0 6px 14px -8px rgba(181, 45, 80, 0.55)',
        }}
        aria-hidden="true"
      >
        <CherryMark size={Math.round(markSize * 0.72)} variant="inverted" />
      </span>
      <span className="inline-flex items-baseline text-[18px] font-extrabold tracking-[-0.03em] text-ink">
        <span>33 DEEP</span>
        <span className="text-cherry">.</span>
      </span>
    </span>
  );
}
