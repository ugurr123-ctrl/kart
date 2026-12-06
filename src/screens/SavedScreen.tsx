import { Bookmark, X } from 'lucide-react';
import { deckForCard, getCardById, type Language } from '../data/cards';
import type { TranslationBundle } from '../i18n/translations';
import { SOFT_CHERRY } from '../theme/colors';
import { translate } from '../i18n/locales';

const russianCardForms: Record<Intl.LDMLPluralRule, string> = {
  zero: 'карточек',
  one: 'карточка',
  two: 'карточки',
  few: 'карточки',
  many: 'карточек',
  other: 'карточки',
};
const russianCardCount = new Intl.PluralRules('ru');

interface SavedScreenProps {
  savedCardIds: readonly string[];
  language: Language;
  t: TranslationBundle;
  onRemoveCard: (cardId: string) => void;
  onOpenDeck: () => void;
  onOpenPremium?: () => void;
}

export function SavedScreen({
  savedCardIds,
  language,
  t,
  onRemoveCard,
  onOpenDeck,
  onOpenPremium,
}: SavedScreenProps) {
  const savedCards = savedCardIds
    .map((id) => getCardById(id))
    .filter((card): card is NonNullable<typeof card> => Boolean(card));

  const countLabel = language === 'ru'
    ? `${savedCards.length} ${russianCardForms[russianCardCount.select(savedCards.length)]}`
    : savedCards.length === 1
      ? t.saved.cardCountSingle
      : `${savedCards.length} ${t.saved.cardCountPlural}`;

  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-hidden px-6 pt-2 pb-4">
      <header className="mb-4 flex shrink-0 items-baseline justify-between gap-4">
        <h1 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink">
          {t.saved.title}
        </h1>
        {savedCards.length > 0 ? (
          <span className="text-[13px] font-semibold tabular-nums text-ink-muted">
            {countLabel}
          </span>
        ) : null}
      </header>

      {onOpenPremium && <button type="button" onClick={onOpenPremium} className="mb-3 min-h-11 shrink-0 rounded-xl bg-powder-soft px-3 text-sm font-bold text-cherry">
        {translate(language, 'Kaydettiğin Premium kartları aç', 'Unlock your saved Premium cards')}
      </button>}

      {savedCards.length === 0 ? (
        <section className="my-auto flex flex-col items-center py-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-powder-soft text-cherry">
            <Bookmark className="h-6 w-6" strokeWidth={1.9} />
          </div>
          <h2 className="mt-4 text-[19px] font-bold tracking-[-0.02em] text-ink">
            {t.saved.emptyTitle}
          </h2>
          <p className="mt-2 max-w-[28ch] text-[14px] leading-[1.55] text-ink-muted">
            {t.saved.emptyHint}
          </p>
          <button
            type="button"
            onClick={onOpenDeck}
            className="mt-6 inline-flex h-12 items-center justify-center rounded-2xl bg-cherry px-6 text-[14px] font-semibold text-cream transition-colors duration-150 hover:bg-cherry-hover active:bg-cherry-pressed"
          >
            {t.saved.openDeck}
          </button>
        </section>
      ) : (
        <ul
          className="no-scrollbar flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pb-2"
          aria-label={t.saved.title}
        >
          {savedCards.map((card) => {
            const formattedNumber = String(card.number).padStart(2, '0');

            return (
              <li
                key={card.id}
                data-testid="saved-card-item"
                data-card-id={card.id}
                className="rounded-[22px] border border-hairline bg-cream-card p-5"
                style={{ boxShadow: SOFT_CHERRY.cardShadow }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-muted">
                    <span className="text-cherry">{deckForCard(card.id)?.title[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formattedNumber}/33</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveCard(card.id)}
                    aria-label={`${t.saved.remove}: ${card.text[language]}`}
                    className="-mr-2 inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2.5 text-[13px] font-semibold text-ink-muted transition-colors duration-150 hover:bg-powder-soft hover:text-cherry"
                  >
                    <X className="h-4 w-4" strokeWidth={2.2} />
                    <span>{t.saved.remove}</span>
                  </button>
                </div>

                <p className="mt-2 text-[17px] font-semibold leading-[1.42] tracking-[-0.01em] text-ink">
                  {card.text[language]}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
