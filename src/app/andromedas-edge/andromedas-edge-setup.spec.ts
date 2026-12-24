import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FACTIONS,
  FACTION_TRANSLATION_KEYS,
  randomizeAndromedasEdgeSetup,
  SOLO_COMMANDERS,
  SOLO_DIFFICULTIES,
} from './andromedas-edge-setup';

describe('randomizeAndromedasEdgeSetup', () => {
  afterEach(() => vi.restoreAllMocks());

  it('has translation keys for all factions', () => {
    expect(Object.keys(FACTION_TRANSLATION_KEYS).sort()).toEqual([...FACTIONS].sort());
  });

  it.each([2, 3, 4])('deals three different factions per player for %s players', (count) => {
    for (let attempt = 0; attempt < 30; attempt += 1) {
      const setup = randomizeAndromedasEdgeSetup(count);
      expect(setup.soloCommander).toBeNull();
      expect(setup.startingPlayer).toBeGreaterThanOrEqual(1);
      expect(setup.startingPlayer).toBeLessThanOrEqual(count);
      expect(setup.players).toHaveLength(count);
      expect(setup.players.every((player) => player.length === 3)).toBe(true);
      const dealt = setup.players.flat();
      expect(new Set(dealt).size).toBe(count * 3);
      expect(dealt.every((faction) => FACTIONS.some((available) => available === faction))).toBe(true);
    }
  });

  it.each(SOLO_DIFFICULTIES)('selects a rank %s commander in solo without choosing a starting player', (difficulty) => {
    const random = vi.spyOn(Math, 'random');
    random.mockReturnValue(0);
    for (let attempt = 0; attempt < 30; attempt += 1) {
      const setup = randomizeAndromedasEdgeSetup(1, difficulty);
      expect(setup.startingPlayer).toBeNull();
      expect(setup.players).toHaveLength(1);
      expect(new Set(setup.players[0]).size).toBe(3);
      expect(setup.players[0].every((faction) =>
        FACTIONS.some((available) => available === faction),
      )).toBe(true);
      expect(SOLO_COMMANDERS[difficulty]).toContain(setup.soloCommander);
    }
  });

  it('assigns the supplied commanders to their three difficulty ranks', () => {
    expect(SOLO_COMMANDERS).toEqual({
      1: ['Captain Fearce', 'Captain Sky', 'Captain Astaurion'],
      2: ['Major Havok', 'Major Key', 'Major Tom'],
      3: ['Commander Frakes', 'Commander Cushing', 'Commander Olmos'],
    });
  });

  it.each([0, 5, 2.5, NaN])('rejects invalid player count %s', (count) => {
    expect(() => randomizeAndromedasEdgeSetup(count)).toThrow(RangeError);
  });
});
