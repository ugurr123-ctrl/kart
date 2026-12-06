import { translate } from '../i18n/locales';
import { Play, RotateCcw } from 'lucide-react';
import { CLASSIC_DECK_ID, DECK_TIERS, type Deck, type Language } from '../data/cards';
import { PastelCover } from './ExploreScreen';
import { DeckCover } from '../components/DeckCover';
import type { TranslationBundle } from '../i18n/translations';

interface DeckDetailScreenProps {
  t: TranslationBundle;
  deck: Deck;
  language: Language;
  onStartQuick?: () => void;
  previewCount?: number;
  resumableCounter: string | null;
  onStartNewGame: () => void;
  onResumeGame: () => void;
}

export function DeckDetailScreen({
  t,
  deck,
  language,
  onStartQuick,
  previewCount,
  resumableCounter,
  onStartNewGame,
  onResumeGame,
}: DeckDetailScreenProps) {
  const hasPreview = previewCount !== undefined && previewCount < deck.cards.length;
  const playerMeta = (deck.couple ? translate(language, '2 kişi · 33 soru', '2 players · 33 questions') : translate(language, '2–8 kişi · 33 soru', '2–8 players · 33 questions'));
  return (
    <main className="flex min-h-0 flex-1 flex-col justify-between px-6 pt-1 pb-5">
      <div className="no-scrollbar flex min-h-0 flex-col overflow-y-auto">
        <section className="flex flex-col items-center text-center">
          {deck.id === CLASSIC_DECK_ID ? <DeckCover label={t.deckCover.label} size="lg" /> : <PastelCover deck={deck} large />}
          <h1 className="mt-3 text-[24px] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink">
            {t.detail.deckName}
          </h1>
          <p className="mt-1 text-[13px] font-medium text-ink-muted">
            {playerMeta}
            {deck.id!==CLASSIC_DECK_ID ? <span className="mt-0.5 block">{deck.description[language]}</span> : null}
          </p>
          <p className="mt-2 rounded-full bg-powder-soft px-3 py-1 text-xs font-bold text-cherry">
            {hasPreview ? translate(language, 'İlk 6 kart ücretsiz · 27 kart Premium', 'First 6 cards free · 27 Premium cards')
              : previewCount !== undefined ? translate(language, 'Tamamen ücretsiz', 'Completely free') : translate(language, 'Tüm kartlar açık', 'All cards unlocked')}
          </p>
        </section>

        <section className="mt-4" aria-labelledby="deck-layers-heading">
          <h2
            id="deck-layers-heading"
            className="mb-1.5 text-[12px] font-semibold text-ink-muted"
          >
            {t.detail.layersHeading}
          </h2>

          <ol className="divide-y divide-hairline border-y border-hairline">
            {DECK_TIERS.map((tier, idx) => {
              const tierCopy = t.tiers[tier.id];
              return (
                <li
                  key={tier.id}
                  className="flex items-baseline justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[12px] font-bold tabular-nums text-cherry">
                        0{idx + 1}
                      </span>
                      <span className="text-[15px] font-bold tracking-[-0.01em] text-ink">
                        {tierCopy.name}
                      </span>
                    </div>
                    <p className="mt-0.5 pl-6 text-[12.5px] leading-[1.35] text-ink-muted">
                      {tierCopy.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-[12px] font-semibold tabular-nums text-ink-muted">
                    {tier.rangeLabel}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      <section className="mt-4 flex shrink-0 flex-col gap-1.5">
        {resumableCounter ? (
          <>
            <button
              type="button"
              onClick={onResumeGame}
              className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-cherry px-6 text-[15px] font-semibold text-cream transition-colors duration-150 hover:bg-cherry-hover active:bg-cherry-pressed"
            >
              <Play className="h-[17px] w-[17px] fill-current" />
              <span>{t.detail.resumeGame}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{resumableCounter}</span>
            </button>
            <button
              type="button"
              onClick={onStartNewGame}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-[13.5px] font-semibold text-ink-muted transition-colors duration-150 hover:bg-powder-soft hover:text-ink"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={2} />
              <span>{t.detail.restartGame}</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onStartNewGame}
            className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-cherry px-6 text-[15px] font-semibold text-cream transition-colors duration-150 hover:bg-cherry-hover active:bg-cherry-pressed"
          >
            <span>{hasPreview ? translate(language, 'Ücretsiz kartlarla başla', 'Start with free cards') : translate(language, '33 kartla oyna', 'Play 33 cards')}</span>
          </button>
        )}
        {onStartQuick && <button type="button" onClick={onStartQuick} className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-hairline bg-cream-card px-4 text-sm font-bold text-cherry hover:bg-powder-soft">{translate(language, 'Hızlı Tur · 7 kart', 'Quick Round · 7 cards')}</button>}
      </section>
    </main>
  );
}
