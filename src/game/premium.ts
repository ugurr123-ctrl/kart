import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';
import { CLASSIC_DECK_ID, type DeckId } from '../data/cards';

export const FREE_PREVIEW_CARDS = 6;
export const premiumPlans = {
  monthly: 'com.thirtythreedeep.app.premium.monthly',
  yearly: 'com.thirtythreedeep.app.premium.yearly',
} as const;

export function freeCardCount(deck: DeckId, total: number) {
  return deck === CLASSIC_DECK_ID || deck === 'first-impressions' ? total : FREE_PREVIEW_CARDS;
}

export interface PremiumProduct {
  id: string;
  price: string;
}

interface Entitlement { expiresAt: number }
interface PremiumStore {
  products(): Promise<{ products: PremiumProduct[] }>;
  entitlement(): Promise<Entitlement>;
  purchase(options: { id: string }): Promise<Entitlement & { pending: boolean }>;
  restore(): Promise<Entitlement>;
  addListener(event: 'entitlementChanged', listener: (state: Entitlement) => void): Promise<PluginListenerHandle>;
}

export const store = registerPlugin<PremiumStore>('PremiumStore');
export const usesAppleStore = Capacitor.getPlatform() === 'ios';
