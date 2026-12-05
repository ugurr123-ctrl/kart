import { ArrowRight } from 'lucide-react';
import { DeckCover } from '../components/DeckCover';
import type { TranslationBundle } from '../i18n/translations';
import { translate, type Language } from '../i18n/locales';

interface HomeScreenProps {
  language: Language;
  t: TranslationBundle;
  resumableCounter: string | null;
  resumeDeckName?: string;
  onOpenDeck: () => void;
  onResumeRound: () => void;
}

export function HomeScreen({
  language,
  t,
  resumableCounter,
  resumeDeckName,
  onOpenDeck,
  onResumeRound,
}: HomeScreenProps) {
  return (
    <main className="flex min-h-0 flex-1 flex-col justify-between px-6 pt-2 pb-5">
      <section>
        <h1 className="max-w-[14ch] text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink text-balance sm:text-[30px]">
          {t.home.headline}
        </h1>
      </section>

      {resumableCounter ? (
        <button type="button" onClick={onResumeRound} className="mt-2 flex min-h-11 shrink-0 flex-wrap items-center justify-between gap-x-2 rounded-xl bg-powder-soft px-3 py-1 text-left text-[13px] font-semibold text-cherry">
          <span>{t.home.resumeRound} · {resumableCounter}</span>
          <span className="text-[12px] text-ink-muted">{resumeDeckName}</span>
        </button>
      ) : null}
      <section className="my-auto flex flex-col items-center py-2">
        <button
          type="button"
          onClick={onOpenDeck}
          aria-label={`${t.home.deckTitle} — ${t.home.openDeck}`}
          className="group flex flex-col items-center rounded-[24px] p-1 transition-opacity duration-150 focus-visible:outline-cherry"
        >
          <DeckCover label={t.deckCover.label} size="md" interactive />
          <span className="mt-3.5 text-[17px] font-bold tracking-[-0.02em] text-ink">
            {t.home.deckTitle}
          </span>
          <span className="mt-0.5 text-[13px] font-medium text-ink-muted">
            {t.home.deckMeta}
          </span>
        </button>
      </section>

      <section className="flex shrink-0 flex-col gap-2">
        <button
          type="button"
          onClick={onOpenDeck}
          className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-cherry px-6 text-[15px] font-semibold text-cream transition-colors duration-150 hover:bg-cherry-hover active:bg-cherry-pressed"
        >
          <span>{t.home.openDeck}</span>
          <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.2} />
        </button>

      </section>
      <a href="/privacy.html" className="mt-2 text-center text-[11px] text-ink-muted underline">{translate(language, 'Gizlilik', 'Privacy')}</a>
    </main>
  );
}
