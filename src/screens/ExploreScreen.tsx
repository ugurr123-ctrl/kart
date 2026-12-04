import { ChevronRight, Crown, GitFork, Heart, MessagesSquare, Moon, Sparkles } from 'lucide-react';
import { CLASSIC_DECK_ID, DECK_IDS, DECKS, PREMIUM_PLAYTEST_UNLOCK, isPremiumDeck, type DeckId, type Deck, type Language } from '../data/cards';
import { DeckCover } from '../components/DeckCover';
import type { TranslationBundle } from '../i18n/translations';
import { SOFT_CHERRY } from '../theme/colors';

interface ExploreScreenProps {
  t: TranslationBundle;
  language: Language;
  onOpenDeck: (id: DeckId) => void;
  onOpenRoute: () => void;
  onOpenGuess: () => void;
  onOpenTable: () => void;
}

export function PremiumBadge(){
  return <span data-testid="premium-badge" className="inline-flex items-center gap-1 rounded-full bg-[#762740] px-2.5 py-1 text-[11px] font-extrabold leading-none text-white"><Crown aria-hidden="true" className="h-3.5 w-3.5 fill-[#F6D88B] text-[#F6D88B]" strokeWidth={1.8} />Premium</span>;
}
export function PastelCover({deck, large=false}:{deck: Deck; large?:boolean}) {
  const Icon = deck.id === 'first-impressions' ? MessagesSquare : deck.id === 'after-hours' ? Moon : deck.id === 'what-if' ? GitFork : deck.couple ? Heart : Sparkles;
  return <div aria-hidden="true" className={'relative mx-auto grid place-items-center ' + (large ? 'h-[128px] w-[106px]' : 'h-[69px] w-[58px]')}>
    <div className="absolute inset-1 rotate-[-12deg] rounded-xl border border-hairline bg-cream" />
    <div style={{background:deck.tint}} className="absolute inset-1 rotate-[7deg] rounded-xl border border-black/10 shadow-sm" />
    <div className="relative flex flex-col items-center text-ink"><Icon strokeWidth={1.6} size={large?28:16}/><span className={large?'text-[32px] font-extrabold':'text-[18px] font-extrabold'}>33</span></div>
  </div>;
}
export function ExploreScreen({ t, language, onOpenDeck, onOpenRoute, onOpenGuess, onOpenTable }: ExploreScreenProps) {
  return (
    <main className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pt-2 pb-4">
      <header className="mb-4 shrink-0">
        <h1 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink">
          {t.explore.title}
        </h1>
        <p className="mt-1 text-[13px] font-medium text-ink-muted">
          {t.explore.subtitle}
        </p>
        {PREMIUM_PLAYTEST_UNLOCK && <p className="mt-2 text-xs font-semibold text-cherry">{language==='tr'?'Test modu: Premium desteler açık.':'Test mode: Premium decks are unlocked.'}</p>}
      </header>
      <button type="button" onClick={onOpenRoute} className="mb-3 flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-[20px] border border-hairline bg-powder-soft p-3 text-left text-ink hover:border-powder">
        <span><span className="block text-sm font-extrabold">{language==='tr'?'Sohbeti Sen Seç':'Choose the Conversation'}</span><span className="mt-0.5 block text-xs text-ink-muted">{language==='tr'?'2 hikâye · Ücretsiz':'2 stories · Free'}</span></span>
        <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-cherry" />
      </button>

      <div className="mb-3 grid shrink-0 grid-cols-2 gap-2.5">
        <button type="button" onClick={onOpenGuess} className="min-h-11 rounded-[18px] border border-hairline bg-cream-card px-3 py-2 text-left text-ink"><span className="block text-[13px] font-extrabold">{language==='tr'?'Beni Nasıl Tanıyorsun?':'How Do You See Me?'}</span><span className="mt-1 block text-[11px] text-ink-muted">{language==='tr'?'7 tahmin kartı':'7 guessing cards'}</span></button>
        <button type="button" onClick={onOpenTable} className="min-h-11 rounded-[18px] border border-hairline bg-cream-card px-3 py-2 text-left text-ink"><span className="block text-[13px] font-extrabold">{language==='tr'?'Bu Masaya Uygun':'For This Table'}</span><span className="mt-1 block text-[11px] text-ink-muted">{language==='tr'?'Kişi sayısını ve derinliği seç':'Choose players and depth'}</span></button>
      </div>
      <section aria-label={t.explore.deckName} className="shrink-0">
        <button
          type="button"
          onClick={() => onOpenDeck(CLASSIC_DECK_ID)}
          className="group block w-full rounded-[26px] border border-hairline bg-cream-card px-4 py-2.5 text-left transition-colors duration-150 hover:border-powder active:scale-[0.99]"
          style={{ boxShadow: SOFT_CHERRY.cardShadow }}
        >
          <div className="flex justify-center py-1.5">
            <DeckCover label={t.deckCover.label} size="sm" interactive />
          </div>

          <div className="mt-1.5 border-t border-hairline pt-1.5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[19px] font-bold tracking-[-0.02em] text-ink">
                {t.explore.deckName}
              </h2>
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-powder-soft text-cherry transition-colors duration-150 group-hover:bg-cherry group-hover:text-cream">
                <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
              </span>
            </div>

            <p className="mt-0.5 text-[13px] font-medium text-ink-muted">
              {t.explore.deckMeta}
            </p>

            <p className="mt-2.5 text-[13.5px] leading-[1.5] text-ink-muted">
              {DECKS[CLASSIC_DECK_ID].description[language]}
            </p>
          </div>
        </button>
      </section>
      <div className="mt-3 grid shrink-0 grid-cols-2 gap-2.5">
        {DECK_IDS.filter(id=>id!==CLASSIC_DECK_ID).map(id=>{
          const deck = DECKS[id];
          return <button type="button" key={id} onClick={()=>onOpenDeck(id)} className="min-w-0 rounded-[20px] border border-hairline bg-cream-card px-2 py-2.5 text-center text-ink hover:border-powder">
            <PastelCover deck={deck}/>
            <span className="mt-1 block text-[13px] font-bold leading-tight">{deck.title[language]}</span>
            {isPremiumDeck(id) && <span className="mt-1.5 block"><PremiumBadge /></span>}
            <span className="mt-1 block text-[10px] font-medium text-ink-muted">{isPremiumDeck(id) && !PREMIUM_PLAYTEST_UNLOCK ? (language==='tr'?'6 kart ücretsiz tadım':'6-card free preview') : (language==='tr'?'33 soru · '+(deck.couple?'2 kişi':'2–8 kişi'):'33 questions · '+(deck.couple?'2 players':'2–8 players'))}</span>
          </button>;
        })}
      </div>
    </main>
  );
}
