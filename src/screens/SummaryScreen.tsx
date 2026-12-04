import { RotateCcw } from 'lucide-react';
import { CherryMark } from '../components/CherryMark';
import { TopBar } from '../components/TopBar';
import type { Language } from '../data/cards';
import type { RoundCounts } from '../game/gameLogic';
import type { TranslationBundle } from '../i18n/translations';
import { SOFT_CHERRY } from '../theme/colors';

interface SummaryScreenProps {
  counts: RoundCounts;
  language: Language;
  t: TranslationBundle;
  onChangeLanguage: (lang: Language) => void;
  onPlayAgain: () => void;
  onBackHome: () => void;
}

export function SummaryScreen({
  counts,
  language,
  t,
  onChangeLanguage,
  onPlayAgain,
  onBackHome,
}: SummaryScreenProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-cream">
      <TopBar
        language={language}
        onChangeLanguage={onChangeLanguage}
        onBrandClick={onBackHome}
      />

      <main className="flex min-h-0 flex-1 flex-col justify-between px-6 pt-3 pb-6">
        <div className="my-auto flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-powder-soft">
            <CherryMark size={30} />
          </div>

          <p className="mt-4 text-[13px] font-semibold tabular-nums text-cherry">
            {t.summary.kicker}
          </p>

          <h1
            data-testid="summary-heading"
            className="mt-1.5 text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink text-balance"
          >
            {t.summary.title}
          </h1>

          <p className="mt-2 max-w-[30ch] text-[14px] leading-[1.5] text-ink-muted">
            {t.summary.subtitle}
          </p>

          {/* Two Factual Round Counters Only — No Fake Scores or Diagnoses */}
          <div className="mt-6 grid w-full grid-cols-2 gap-3">
            <div
              className="flex flex-col items-center rounded-[22px] border border-hairline bg-cream-card px-4 py-5"
              style={{ boxShadow: SOFT_CHERRY.cardShadow }}
            >
              <span
                data-testid="summary-talked-count"
                className="text-[36px] font-extrabold leading-none tracking-[-0.04em] tabular-nums text-cherry"
              >
                {counts.talked}
              </span>
              <span className="mt-2 text-[13px] font-semibold text-ink-muted">
                {t.summary.talkedLabel}
              </span>
            </div>

            <div
              className="flex flex-col items-center rounded-[22px] border border-hairline bg-cream-card px-4 py-5"
              style={{ boxShadow: SOFT_CHERRY.cardShadow }}
            >
              <span
                data-testid="summary-skipped-count"
                className="text-[36px] font-extrabold leading-none tracking-[-0.04em] tabular-nums text-ink"
              >
                {counts.skipped}
              </span>
              <span className="mt-2 text-[13px] font-semibold text-ink-muted">
                {t.summary.skippedLabel}
              </span>
            </div>
          </div>
        </div>

        <section className="mt-5 flex shrink-0 flex-col gap-2.5">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-cherry px-6 text-[15px] font-semibold text-cream transition-colors duration-150 hover:bg-cherry-hover active:bg-cherry-pressed"
          >
            <RotateCcw className="h-[17px] w-[17px]" strokeWidth={2.2} />
            <span>{t.summary.playAgain}</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex h-[50px] w-full items-center justify-center rounded-2xl border border-hairline bg-cream-card px-6 text-[15px] font-semibold text-ink transition-colors duration-150 hover:border-powder hover:bg-powder-soft/50"
          >
            {t.summary.backHome}
          </button>
        </section>
      </main>
    </div>
  );
}
