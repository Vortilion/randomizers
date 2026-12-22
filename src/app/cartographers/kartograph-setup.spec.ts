import { afterEach, describe, expect, it, vi } from 'vitest';
import { randomizeKartographSetup, SCORING_CARDS } from './kartograph-setup';

describe('randomizeKartographSetup', () => {
  afterEach(() => vi.restoreAllMocks());

  it('selects one card from each category and assigns them to four decrees', () => {
    for (let attempt = 0; attempt < 100; attempt += 1) {
      const { cards, mapSide } = randomizeKartographSetup();
      expect(cards).toHaveLength(4);
      expect(new Set(cards.map((card) => card.category)).size).toBe(4);
      for (const card of cards) {
        expect(SCORING_CARDS[card.category]).toContain(card.id);
      }
      expect(['A', 'B']).toContain(mapSide);
    }
  });

  it('can select every card and both map sides', () => {
    for (let index = 0; index < 4; index += 1) {
      vi.spyOn(Math, 'random').mockReturnValue((index + 0.1) / 4);
      const setup = randomizeKartographSetup();
      for (const card of setup.cards) {
        expect(card.id).toBe(SCORING_CARDS[card.category][index]);
      }
      expect(setup.mapSide).toBe(index < 2 ? 'A' : 'B');
      vi.restoreAllMocks();
    }
  });

  it('randomizes the assignment of categories to decrees', () => {
    const random = vi.spyOn(Math, 'random');
    random.mockReturnValue(0);
    const first = randomizeKartographSetup().cards.map((card) => card.category);
    random.mockReturnValue(0.99);
    const second = randomizeKartographSetup().cards.map((card) => card.category);
    expect(first).not.toEqual(second);
  });
});
