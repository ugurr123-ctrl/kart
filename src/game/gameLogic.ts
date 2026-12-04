import { CLASSIC_CARDS, CLASSIC_DECK_ID, DECKS, type DeckId } from '../data/cards';

export type CardDecision = 'talked' | 'skipped';

export interface GameSession {
  readonly deckId: string;
  readonly currentIndex: number;
  readonly decisions: Readonly<Record<string, CardDecision>>;
  readonly isComplete: boolean;
}

export interface RoundCounts {
  readonly talked: number;
  readonly skipped: number;
}

export const TOTAL_CARDS = CLASSIC_CARDS.length;

export function createNewSession(deckId: DeckId = CLASSIC_DECK_ID): GameSession {
  return {
    deckId,
    currentIndex: 0,
    decisions: {},
    isComplete: false,
  };
}

/**
 * Records a decision ('talked' or 'skipped') for the current card,
 * overwriting any previous decision for that card ID so it is never
 * double-counted when players go back and re-decide.
 */
export function recordDecisionAndAdvance(
  session: GameSession,
  decision: CardDecision
): GameSession {
  const cards = DECKS[session.deckId as DeckId]?.cards ?? CLASSIC_CARDS;
  const safeIndex = Math.max(0, Math.min(session.currentIndex, TOTAL_CARDS - 1));
  const currentCard = cards[safeIndex];
  const updatedDecisions: Record<string, CardDecision> = {
    ...session.decisions,
    [currentCard.id]: decision,
  };

  if (safeIndex >= TOTAL_CARDS - 1) {
    return {
      ...session,
      currentIndex: TOTAL_CARDS - 1,
      decisions: updatedDecisions,
      isComplete: true,
    };
  }

  return {
    ...session,
    currentIndex: safeIndex + 1,
    decisions: updatedDecisions,
    isComplete: false,
  };
}

export function goToPreviousCard(session: GameSession): GameSession {
  if (session.currentIndex <= 0) {
    return session;
  }

  return {
    ...session,
    currentIndex: session.currentIndex - 1,
    isComplete: false,
  };
}

export function getRoundCounts(decisions: Readonly<Record<string, CardDecision>>, deckId: DeckId = CLASSIC_DECK_ID): RoundCounts {
  let talked = 0;
  let skipped = 0;

  for (const card of DECKS[deckId].cards) {
    const decision = decisions[card.id];
    if (decision === 'talked') {
      talked += 1;
    } else if (decision === 'skipped') {
      skipped += 1;
    }
  }

  return { talked, skipped };
}

export function formatCardCounter(index: number, total: number = TOTAL_CARDS): string {
  const current = Math.max(1, Math.min(index + 1, total));
  return `${String(current).padStart(2, '0')}/${String(total).padStart(2, '0')}`;
}

export function hasResumableProgress(session: GameSession | null): session is GameSession {
  if (!session || session.isComplete) {
    return false;
  }
  return session.currentIndex > 0 || Object.keys(session.decisions).length > 0;
}
