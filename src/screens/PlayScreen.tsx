import { translate } from '../i18n/locales';
import { Bookmark, Share2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Language, QuestionCard } from '../data/cards';
import { formatCardCounter } from '../game/gameLogic';
import type { TranslationBundle } from '../i18n/translations';
import { SOFT_CHERRY } from '../theme/colors';
import { TopBar } from '../components/TopBar';

interface PlayScreenProps {
  card: QuestionCard;
  showIntro: boolean;
  total: number;
  canFollow: boolean;
  followPending: boolean;
  onFollow: () => void;
  onShare: () => void;
  currentIndex: number;
  direction: 1 | -1;
  isSaved: boolean;
  language: Language;
  t: TranslationBundle;
  onChangeLanguage: (lang: Language) => void;
  onExit: () => void;
  onToggleSave: (cardId: string) => void;
  onBack: () => void;
  onSkip: () => void;
  onNext: () => void;
}

export function PlayScreen({
  card,
  showIntro,
  total,
  canFollow,
  followPending,
  onFollow,
  onShare,
  currentIndex,
  direction,
  isSaved,
  language,
  t,
  onChangeLanguage,
  onExit,
  onToggleSave,
  onBack,
  onSkip,
  onNext,
}: PlayScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const counterLabel = formatCardCounter(currentIndex, total);
  const tierName = t.tiers[card.tier].name;
  const isFirstCard = currentIndex === 0;
  const sections = total===33 ? [11,11,11] : total===7 ? [3,2,2] : [total];

  return (
    <div className="flex h-full flex-col overflow-hidden bg-cream">
      <TopBar
        language={language}
        onChangeLanguage={onChangeLanguage}
        backButton={{
          label: t.play.exitLabel,
          onClick: onExit,
        }}
        centerContent={
          <div className="flex min-w-0 flex-col items-center text-center leading-tight">
            <span className="max-w-full truncate text-[13px] font-bold tracking-[-0.01em] text-ink">
              {tierName}
            </span>
            <span
              data-testid="card-counter"
              className="mt-0.5 text-[12px] font-bold tabular-nums text-cherry"
            >
              {counterLabel}
            </span>
          </div>
        }
      />

      <div className="shrink-0 px-5">
        <div role="progressbar" aria-label={tierName} aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={total} className={sections.length===3?'grid grid-cols-3 gap-1':'grid grid-cols-1'}>
          {sections.map((count,i)=><div key={i} className="h-[3px] overflow-hidden rounded-full bg-powder/60"><div className="h-full rounded-full bg-cherry transition-[width] motion-reduce:transition-none" style={{width: Math.max(0,Math.min(1,(currentIndex+1-sections.slice(0,i).reduce((a,b)=>a+b,0))/count))*100+'%'}} /></div>)}
        </div>
        {showIntro && isFirstCard ? <p className="mt-2 text-center text-[12px] leading-tight text-ink-muted">{translate(language, 'Soruyu sesli oku, sonra telefonu sıradaki kişiye ver.', 'Read the card aloud, then pass the phone to the next person.')}</p> : null}
      </div>

      {/* Center Single Question Card */}
      <main className="flex min-h-0 flex-1 flex-col items-center justify-center px-5 py-4">
        <div className="relative grid h-full w-full place-items-center">
          <AnimatePresence initial={false} custom={direction}>
            <motion.article
              key={card.id}
              custom={direction}
              data-testid="question-card"
              data-card-id={card.id}
              variants={{
                enter: (travel: number) => prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: travel * 18 },
                leave: (travel: number) => prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: travel * -16, pointerEvents: 'none' },
              }}
              initial="enter"
              animate={{ opacity: 1, x: 0 }}
              exit="leave"
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.16, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative col-start-1 row-start-1 flex h-full max-h-[380px] min-h-0 w-full max-w-[360px] flex-col rounded-[28px] border border-hairline bg-cream-card p-6"
              style={{ boxShadow: SOFT_CHERRY.cardShadow }}
            >
              {/* Top-right Bookmark Toggle */}
              <div className="flex shrink-0 items-center justify-end gap-1">
                <button type="button" aria-label={translate(language, 'Soru kartını paylaş', 'Share question card')} className="-mt-1 inline-flex h-11 w-11 items-center justify-center rounded-xl text-ink-muted hover:bg-powder-soft hover:text-cherry" onClick={onShare}><Share2 className="h-5 w-5" /></button>
                <button
                  type="button"
                  onClick={() => onToggleSave(card.id)}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? t.play.unsaveCardLabel : t.play.saveCardLabel}
                  className={`-mt-1 -mr-1 inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-150 ${
                    isSaved
                      ? 'bg-powder-soft text-cherry'
                      : 'text-ink-muted hover:bg-powder-soft/60 hover:text-ink'
                  }`}
                >
                  <Bookmark
                    className="h-[22px] w-[22px]"
                    strokeWidth={2}
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              {/* Only the Question Text */}
              <div className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-1 pt-1 pb-4 text-center">
                <p
                  data-testid="question-text"
                  className="my-auto break-words text-[22px] font-semibold leading-[1.36] tracking-[-0.02em] text-ink text-balance sm:text-[24px]"
                >
                  {card.text[language]}
                </p>
              </div>
              {canFollow || followPending ? <div className="shrink-0 text-center">
                {canFollow ? <button type="button" className="min-h-11 rounded-xl px-3 text-xs font-bold text-cherry hover:bg-powder-soft" onClick={onFollow}>{translate(language, 'Buna dönelim', 'Come back to this')}</button> : <p role="status" className="text-xs font-semibold text-cherry">{translate(language, 'Bu soruya birazdan döneceğiz.', 'We’ll come back to this question soon.')}</p>}
              </div> : null}
            </motion.article>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Controls: Back, Skip, Cherry Next */}
      <footer className="shrink-0 px-5 pt-1 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto grid w-full max-w-[360px] grid-cols-[minmax(0,0.85fr)_minmax(0,0.9fr)_minmax(0,1.25fr)] gap-2.5">
          <button
            type="button"
            onClick={onBack}
            disabled={isFirstCard}
            className="inline-flex h-[52px] items-center justify-center rounded-2xl border border-hairline bg-cream px-3 text-[15px] font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:bg-powder-soft/60 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-cream"
          >
            {t.play.back}
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="inline-flex h-[52px] items-center justify-center rounded-2xl border border-hairline bg-cream-card px-3 text-[15px] font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:border-powder hover:bg-powder-soft/50 active:scale-[0.98]"
          >
            {t.play.skip}
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex h-[52px] items-center justify-center rounded-2xl bg-cherry px-4 text-[15px] font-semibold whitespace-nowrap text-cream transition-colors duration-150 hover:bg-cherry-hover active:bg-cherry-pressed active:scale-[0.98]"
          >
            {t.play.next}
          </button>
        </div>
      </footer>
    </div>
  );
}
