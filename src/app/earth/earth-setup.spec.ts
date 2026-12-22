import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Card,
  CLIMATES,
  ECOSYSTEMS,
  EarthMode,
  FAUNA,
  ISLANDS,
  randomizeEarthSetup,
} from './earth-setup';

function cardIndex(cards: readonly Card[], name: string): number {
  return cards.findIndex((card) => card.includes(name));
}

describe('randomizeEarthSetup', () => {
  afterEach(() => vi.restoreAllMocks());

  it.each<EarthMode>(['beginner', 'standard', 'advanced'])(
    'deals a valid %s setup for every player count',
    (mode) => {
      for (const count of [2, 3, 4, 5]) {
        for (let attempt = 0; attempt < 20; attempt += 1) {
          const setup = randomizeEarthSetup(count, mode);
          const perPlayer = mode === 'advanced' ? 2 : 1;
          expect(setup.players).toHaveLength(count);
          expect(setup.startingPlayer).toBeGreaterThanOrEqual(1);
          expect(setup.startingPlayer).toBeLessThanOrEqual(count);
          expect(setup.fauna).toHaveLength(4);
          const faunaIds = setup.fauna.map((name) => cardIndex(FAUNA, name));
          expect(faunaIds).not.toContain(-1);
          expect(new Set(faunaIds).size).toBe(4);
          expect(setup.ecosystems).toHaveLength(mode === 'beginner' ? 0 : 2);

          const islands = setup.players.flatMap((player) => player.islands);
          const climates = setup.players.flatMap((player) => player.climates);
          const ecosystems = setup.players.flatMap((player) => player.ecosystems);
          for (const player of setup.players) {
            expect(player.islands).toHaveLength(perPlayer);
            expect(player.climates).toHaveLength(perPlayer);
            expect(player.ecosystems).toHaveLength(mode === 'beginner' ? 0 : perPlayer);
          }
          for (const [chosen, all] of [[islands, ISLANDS], [climates, CLIMATES]] as const) {
            const ids = chosen.map((card) => all.indexOf(card));
            expect(ids).not.toContain(-1);
            expect(new Set(ids).size).toBe(count * perPlayer);
          }
          const ecosystemIds = [
            ...setup.ecosystems.map((name) => cardIndex(ECOSYSTEMS, name)),
            ...ecosystems.map((card) => ECOSYSTEMS.indexOf(card)),
          ];
          expect(ecosystemIds).not.toContain(-1);
          expect(new Set(ecosystemIds).size).toBe(ecosystemIds.length);
        }
      }
    },
  );

  it('can select either side of shared cards', () => {
    const random = vi.spyOn(Math, 'random');
    random.mockReturnValue(0);
    const first = randomizeEarthSetup(2, 'standard');
    random.mockReturnValue(0.999);
    const second = randomizeEarthSetup(2, 'standard');
    expect(first.fauna.every((name) => FAUNA.some((card) => card[0] === name))).toBe(true);
    expect(first.ecosystems.every((name) => ECOSYSTEMS.some((card) => card[0] === name))).toBe(true);
    expect(second.fauna.every((name) => FAUNA.some((card) => card[1] === name))).toBe(true);
    expect(second.ecosystems.every((name) => ECOSYSTEMS.some((card) => card[1] === name))).toBe(true);
  });

  it('uses the standard card counts for solo', () => {
    const setup = randomizeEarthSetup(1, 'standard');
    expect(setup.startingPlayer).toBe(1);
    expect(setup.fauna).toHaveLength(4);
    expect(setup.ecosystems).toHaveLength(2);
    expect(setup.players).toHaveLength(1);
    expect(setup.players[0].islands).toHaveLength(1);
    expect(setup.players[0].climates).toHaveLength(1);
    expect(setup.players[0].ecosystems).toHaveLength(1);
    const personal = setup.players[0].ecosystems[0];
    expect(setup.ecosystems.some((name) => personal.includes(name))).toBe(false);
  });

  it.each<EarthMode>(['beginner', 'advanced'])('rejects %s setup for solo', (mode) => {
    expect(() => randomizeEarthSetup(1, mode)).toThrow(RangeError);
  });

  it.each([0, 6, 2.5])('rejects invalid player count %s', (count) => {
    expect(() => randomizeEarthSetup(count, 'standard')).toThrow(RangeError);
  });
});
