import type { Language, TierId } from '../data/cards';
import { translateBundle } from './locales';

export interface TranslationBundle {
  brand: string;
  nav: {
    home: string;
    explore: string;
    saved: string;
  };
  home: {
    headline: string;
    deckTitle: string;
    deckMeta: string;
    openDeck: string;
    resumeRound: string;
  };
  explore: {
    title: string;
    subtitle: string;
    deckName: string;
    deckMeta: string;
    deckDescription: string;
    openDeck: string;
  };
  detail: {
    backLabel: string;
    deckName: string;
    meta: string;
    layersHeading: string;
    startGame: string;
    resumeGame: string;
    restartGame: string;
  };
  tiers: Record<
    TierId,
    {
      name: string;
      description: string;
    }
  >;
  play: {
    exitLabel: string;
    saveCardLabel: string;
    unsaveCardLabel: string;
    back: string;
    skip: string;
    next: string;
    finish: string;
    speakHint: string;
  };
  saved: {
    title: string;
    emptyTitle: string;
    emptyHint: string;
    openDeck: string;
    remove: string;
    cardCountSingle: string;
    cardCountPlural: string;
  };
  summary: {
    kicker: string;
    title: string;
    subtitle: string;
    talkedLabel: string;
    skippedLabel: string;
    playAgain: string;
    backHome: string;
  };
  deckCover: {
    label: string;
  };
}

const BASE_TRANSLATIONS: Record<'tr' | 'en', TranslationBundle> = {
  tr: {
    brand: '33 DEEP.',
    nav: {
      home: 'Ana Sayfa',
      explore: 'Keşfet',
      saved: 'Kaydedilenler',
    },
    home: {
      headline: 'Sohbet biraz derine insin.',
      deckTitle: '33 Soru',
      deckMeta: 'Klasik Deste · 2–8 kişi · Tek telefon',
      openDeck: 'Desteyi aç',
      resumeRound: 'Tura devam et',
    },
    explore: {
      title: 'Keşfet',
      subtitle: 'Bir sohbet destesini seç',
      deckName: 'Klasik Deste',
      deckMeta: '33 soru · 2–8 kişi · Tek telefon',
      deckDescription:
        'Hafif sorularla açılan, adım adım daha kişisel ve içten bir sohbete ilerleyen 33 kartlık temel deste.',
      openDeck: 'Desteyi incele',
    },
    detail: {
      backLabel: 'Geri dön',
      deckName: 'Klasik Deste',
      meta: '2–8 kişi · Tek telefon',
      layersHeading: 'Üç katman',
      startGame: 'Oyuna başla',
      resumeGame: 'Tura devam et',
      restartGame: 'Baştan başla',
    },
    tiers: {
      warmup: {
        name: 'Isınma',
        description: 'Sohbeti rahatça açan hafif sorular',
      },
      personal: {
        name: 'Biraz kişisel',
        description: 'Alışkanlıklar, sınırlar ve bakış açıları',
      },
      deeper: {
        name: 'Derine in',
        description: 'İçtenlik ve paylaşım isteyen sorular',
      },
    },
    play: {
      exitLabel: 'Oyundan çık',
      saveCardLabel: 'Kartı kaydet',
      unsaveCardLabel: 'Kaydedilenlerden çıkar',
      back: 'Geri',
      skip: 'Pas',
      next: 'Sonraki',
      finish: 'Bitir',
      speakHint: 'Sırayla yüksek sesle yanıtlayın',
    },
    saved: {
      title: 'Kaydedilenler',
      emptyTitle: 'Henüz kart kaydetmedin',
      emptyHint: 'Oyun sırasında sevdiğin soruları sağ üstteki yer imiyle buraya ekleyebilirsin.',
      openDeck: 'Desteyi aç',
      remove: 'Çıkar',
      cardCountSingle: '1 kart',
      cardCountPlural: 'kart',
    },
    summary: {
      kicker: 'Klasik Deste · 33/33',
      title: 'Tur tamamlandı.',
      subtitle: 'Telefonu bırakın, kalan sohbet kendiliğinden aksın.',
      talkedLabel: 'Konuşulan kart',
      skippedLabel: 'Pas geçilen kart',
      playAgain: 'Tekrar oyna',
      backHome: 'Ana sayfaya dön',
    },
    deckCover: {
      label: '33 SORU',
    },
  },
  en: {
    brand: '33 DEEP.',
    nav: {
      home: 'Home',
      explore: 'Explore',
      saved: 'Saved',
    },
    home: {
      headline: 'Let the conversation go a little deeper.',
      deckTitle: '33 Questions',
      deckMeta: 'Classic Deck · 2–8 players · One phone',
      openDeck: 'Open deck',
      resumeRound: 'Continue round',
    },
    explore: {
      title: 'Explore',
      subtitle: 'Pick a deck to start the conversation',
      deckName: 'Classic Deck',
      deckMeta: '33 questions · 2–8 players · One phone',
      deckDescription:
        'A 33-card core deck that opens lightly and moves step by step into honest, personal conversation.',
      openDeck: 'View deck',
    },
    detail: {
      backLabel: 'Go back',
      deckName: 'Classic Deck',
      meta: '2–8 players · One phone',
      layersHeading: 'Three layers',
      startGame: 'Start game',
      resumeGame: 'Continue round',
      restartGame: 'Start over',
    },
    tiers: {
      warmup: {
        name: 'Warm-up',
        description: 'Light openers to ease everyone in',
      },
      personal: {
        name: 'A little personal',
        description: 'Habits, boundaries, and perspectives',
      },
      deeper: {
        name: 'Go deeper',
        description: 'Questions for honesty and reflection',
      },
    },
    play: {
      exitLabel: 'Leave round',
      saveCardLabel: 'Save card',
      unsaveCardLabel: 'Remove from saved',
      back: 'Back',
      skip: 'Skip',
      next: 'Next',
      finish: 'Finish',
      speakHint: 'Take turns answering out loud',
    },
    saved: {
      title: 'Saved',
      emptyTitle: 'You haven’t saved any cards yet',
      emptyHint: 'Tap the bookmark in the top-right corner of any card during a round to keep it here.',
      openDeck: 'Open deck',
      remove: 'Remove',
      cardCountSingle: '1 card',
      cardCountPlural: 'cards',
    },
    summary: {
      kicker: 'Classic Deck · 33/33',
      title: 'Round complete.',
      subtitle: 'Set the phone down and let the rest of the conversation flow.',
      talkedLabel: 'Cards discussed',
      skippedLabel: 'Cards skipped',
      playAgain: 'Play again',
      backHome: 'Back to home',
    },
    deckCover: {
      label: '33 QUESTIONS',
    },
  },
};

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  ...BASE_TRANSLATIONS,
  es: translateBundle(BASE_TRANSLATIONS.en, 'es'),
  de: translateBundle(BASE_TRANSLATIONS.en, 'de'),
  ru: translateBundle(BASE_TRANSLATIONS.en, 'ru'),
};
