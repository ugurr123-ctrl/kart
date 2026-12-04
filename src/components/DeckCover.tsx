import { SOFT_CHERRY } from '../theme/colors';
import { CherryMark } from './CherryMark';

interface DeckCoverProps {
  label: string;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

const SIZE_CONFIG = {
  sm: {
    wrapper: 'w-[136px] h-[170px]',
    card: 'w-[106px] h-[144px] rounded-[18px]',
    backOffset: '-translate-x-3 translate-y-1.5 -rotate-[7deg]',
    frontOffset: 'translate-x-3 -translate-y-0.5 rotate-[2.5deg]',
    frontHover: 'group-hover:rotate-[4deg] group-hover:-translate-y-1',
    backHover: 'group-hover:-rotate-[9deg] group-hover:-translate-x-3.5',
    numberClass: 'text-[40px]',
    cornerClass: 'text-[10px]',
    labelClass: 'text-[8.5px] tracking-[0.15em]',
    cherrySize: 17,
    padding: 'p-3',
  },
  md: {
    wrapper: 'w-[196px] h-[240px]',
    card: 'w-[154px] h-[206px] rounded-[22px]',
    backOffset: '-translate-x-4 translate-y-2 -rotate-[7deg]',
    frontOffset: 'translate-x-3.5 -translate-y-1 rotate-[2.5deg]',
    frontHover: 'group-hover:rotate-[4deg] group-hover:-translate-y-1.5',
    backHover: 'group-hover:-rotate-[9deg] group-hover:-translate-x-5',
    numberClass: 'text-[62px]',
    cornerClass: 'text-[11px]',
    labelClass: 'text-[9.5px] tracking-[0.17em]',
    cherrySize: 22,
    padding: 'p-4',
  },
  lg: {
    wrapper: 'w-[172px] h-[208px]',
    card: 'w-[136px] h-[180px] rounded-[20px]',
    backOffset: '-translate-x-4 translate-y-1.5 -rotate-[7deg]',
    frontOffset: 'translate-x-3 -translate-y-0.5 rotate-[2.5deg]',
    frontHover: 'group-hover:rotate-[4deg] group-hover:-translate-y-1.5',
    backHover: 'group-hover:-rotate-[9deg] group-hover:-translate-x-4.5',
    numberClass: 'text-[54px]',
    cornerClass: 'text-[10px]',
    labelClass: 'text-[9px] tracking-[0.16em]',
    cherrySize: 20,
    padding: 'p-3.5',
  },
} as const;

/**
 * Signature visual centerpiece of 33 DEEP:
 * Two physical cards stacked at subtle angles — solid cherry behind, solid cream in front —
 * displaying sculptural typographic "33" and a minimal cherry emblem.
 */
export function DeckCover({ label, size = 'md', interactive = false }: DeckCoverProps) {
  const cfg = SIZE_CONFIG[size];

  return (
    <div
      className={`relative mx-auto flex items-center justify-center select-none ${cfg.wrapper}`}
      aria-hidden="true"
    >
      {/* Back Card: Solid Cherry */}
      <div
        className={`absolute ${cfg.card} ${cfg.backOffset} ${
          interactive ? `${cfg.backHover} transition-transform duration-200 ease-out` : ''
        }`}
        style={{
          backgroundColor: SOFT_CHERRY.cherry,
          boxShadow: SOFT_CHERRY.deckBackShadow,
        }}
      >
        <div
          className="h-full w-full rounded-[inherit] border"
          style={{ borderColor: 'rgba(255, 248, 244, 0.22)' }}
        >
          <div className="flex h-full flex-col justify-between p-3.5">
            <div className="flex items-start justify-between">
              <span
                className="font-bold tracking-wider opacity-85"
                style={{
                  color: SOFT_CHERRY.cream,
                  fontSize: size === 'sm' ? '9px' : '11px',
                }}
              >
                33
              </span>
              <span
                className="mt-1 h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: SOFT_CHERRY.powder }}
              />
            </div>
            <div className="flex items-end justify-start">
              <span
                className="font-semibold tracking-[0.2em] opacity-75"
                style={{
                  color: SOFT_CHERRY.powder,
                  fontSize: size === 'sm' ? '8px' : '9px',
                }}
              >
                DEEP.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Front Card: Solid Warm Cream */}
      <div
        className={`relative z-10 flex flex-col justify-between border ${cfg.card} ${cfg.padding} ${cfg.frontOffset} ${
          interactive ? `${cfg.frontHover} transition-transform duration-200 ease-out` : ''
        }`}
        style={{
          backgroundColor: SOFT_CHERRY.creamCard,
          borderColor: SOFT_CHERRY.hairline,
          boxShadow: SOFT_CHERRY.deckFrontShadow,
        }}
      >
        {/* Top Row: Corner index + Bespoke Cherry Mark */}
        <div className="flex items-start justify-between">
          <span
            className={`font-bold tabular-nums tracking-tight ${cfg.cornerClass}`}
            style={{ color: SOFT_CHERRY.cherry }}
          >
            33
          </span>
          <CherryMark size={cfg.cherrySize} />
        </div>

        {/* Centerpiece: Sculptural "33" */}
        <div className="my-auto flex flex-col items-center justify-center text-center">
          <span
            className={`font-extrabold leading-none tracking-[-0.06em] tabular-nums ${cfg.numberClass}`}
            style={{ color: SOFT_CHERRY.cherry }}
          >
            33
          </span>
          <span
            className="mt-2.5 h-[2px] w-7 rounded-full"
            style={{ backgroundColor: SOFT_CHERRY.powder }}
          />
          <span
            className={`mt-2.5 font-semibold ${cfg.labelClass}`}
            style={{ color: SOFT_CHERRY.ink }}
          >
            {label}
          </span>
        </div>

        {/* Bottom Row: Subtle mirrored index */}
        <div className="flex items-end justify-between">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: SOFT_CHERRY.powder }}
          />
          <span
            className={`font-bold tabular-nums tracking-tight rotate-180 ${cfg.cornerClass}`}
            style={{ color: SOFT_CHERRY.cherry }}
          >
            33
          </span>
        </div>
      </div>
    </div>
  );
}
