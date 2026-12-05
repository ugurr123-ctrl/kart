import { CLASSIC_DECK_ID, DECK_IDS, DECKS, isDeckId, type DeckId, type Language } from '../data/cards';
import type { CardDecision, GameSession } from './gameLogic';
import { isLanguage } from '../i18n/locales';

const STORAGE_KEYS = {
  language: '33deep.language.v1',
  savedCards: '33deep.savedCards.v1',
  session: '33deep.session.v1',
} as const;

const VALID_CARD_IDS = new Set<string>(DECK_IDS.flatMap(id=>DECKS[id].cards.map(card=>card.id)));
const sessionKey = (id: DeckId) => id === CLASSIC_DECK_ID ? STORAGE_KEYS.session : STORAGE_KEYS.session + '.' + id;
const RECENT_KEY = '33deep.recentDeck.v1';
export function loadRecentDeck(): DeckId { try { const id = window.localStorage.getItem(RECENT_KEY); return isDeckId(id) ? id : CLASSIC_DECK_ID; } catch { return CLASSIC_DECK_ID; } }
export function saveRecentDeck(id: DeckId) { try { window.localStorage.setItem(RECENT_KEY,id); } catch {} }
const deviceLanguage = (): Language => {
  const code = typeof navigator !== 'undefined' ? navigator.language.split('-')[0].toLowerCase() : 'en';
  return isLanguage(code) ? code : 'en';
};

function isBrowserStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function loadLanguage(): Language {
  if (!isBrowserStorageAvailable()) return deviceLanguage();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.language);
    if (isLanguage(raw)) {
      return raw;
    }
  } catch {
    // Ignore storage read issues
  }
  return deviceLanguage();
}

export function saveLanguage(language: Language): void {
  if (!isBrowserStorageAvailable()) return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.language, language);
  } catch {
    // Ignore storage write issues
  }
}

export function loadSavedCardIds(): string[] {
  if (!isBrowserStorageAvailable()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.savedCards);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const uniqueValid: string[] = [];
    for (const item of parsed) {
      if (typeof item === 'string' && VALID_CARD_IDS.has(item) && !uniqueValid.includes(item)) {
        uniqueValid.push(item);
      }
    }
    return uniqueValid;
  } catch {
    return [];
  }
}

export function saveSavedCardIds(ids: readonly string[]): void {
  if (!isBrowserStorageAvailable()) return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.savedCards, JSON.stringify(ids));
  } catch {
    // Ignore storage write issues
  }
}

export function loadGameSession(deckId: DeckId = CLASSIC_DECK_ID): GameSession | null {
  if (!isBrowserStorageAvailable()) return null;
  try {
    const raw = window.localStorage.getItem(sessionKey(deckId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GameSession>;
    if (typeof parsed.currentIndex !== 'number' || !Number.isInteger(parsed.currentIndex)) {
      return null;
    }
    const cards = DECKS[deckId].cards;
    const validIds = new Set(cards.map(card=>card.id));
    const clampedIndex = Math.max(0, Math.min(parsed.currentIndex, cards.length - 1));
    const decisions: Record<string, CardDecision> = {};
    if (parsed.decisions && typeof parsed.decisions === 'object') {
      for (const [cardId, value] of Object.entries(parsed.decisions)) {
        if (validIds.has(cardId) && (value === 'talked' || value === 'skipped')) {
          decisions[cardId] = value;
        }
      }
    }
    return {
      deckId,
      currentIndex: clampedIndex,
      decisions,
      isComplete: Boolean(parsed.isComplete),
    };
  } catch {
    return null;
  }
}

export function saveGameSession(session: GameSession | null, deckId: DeckId = CLASSIC_DECK_ID): void {
  if (!isBrowserStorageAvailable()) return;
  try {
    if (!session) {
      window.localStorage.removeItem(sessionKey(deckId));
    } else {
      window.localStorage.setItem(sessionKey(deckId), JSON.stringify(session));
    }
  } catch {
    // Ignore storage write issues
  }
}
