export const FACTIONS = [
  'Allied Tribes',
  'Arkanoan Shipwrights',
  'Astrodrakus',
  'DarkStar Acolytes',
  'Drakanarn Flamekeeper',
  'Elders of Dwellenon',
  'Funginar Sporegots',
  'Jelluloid Technoblorps',
  'Krawln',
  'Mecharon Synthborn',
  'Nebulon Cloudpeople',
  'Plutonian Empire',
  'Pulsewar Refugees',
  'Spacepirates of Nightmare Cove',
  'Tolzeed Porters',
  'Welden Forgefolk',
  'Wolfguardian Howlers',
  'Zodian Warmongers',
] as const;

export type Faction = (typeof FACTIONS)[number];

export const FACTION_TRANSLATION_KEYS: Readonly<Record<Faction, string>> = {
  'Allied Tribes': 'allied-tribes',
  'Arkanoan Shipwrights': 'arkanoan-shipwrights',
  Astrodrakus: 'astrodrakus',
  'DarkStar Acolytes': 'darkstar-acolytes',
  'Drakanarn Flamekeeper': 'drakanarn-flamekeeper',
  'Elders of Dwellenon': 'elders-of-dwellenon',
  'Funginar Sporegots': 'funginar-sporegots',
  'Jelluloid Technoblorps': 'jelluloid-technoblorps',
  Krawln: 'krawln',
  'Mecharon Synthborn': 'mecharon-synthborn',
  'Nebulon Cloudpeople': 'nebulon-cloudpeople',
  'Plutonian Empire': 'plutonian-empire',
  'Pulsewar Refugees': 'pulsewar-refugees',
  'Spacepirates of Nightmare Cove': 'spacepirates-of-nightmare-cove',
  'Tolzeed Porters': 'tolzeed-porters',
  'Welden Forgefolk': 'welden-forgefolk',
  'Wolfguardian Howlers': 'wolfguardian-howlers',
  'Zodian Warmongers': 'zodian-warmongers',
};

export const SOLO_DIFFICULTIES = [1, 2, 3] as const;

export type SoloDifficulty = (typeof SOLO_DIFFICULTIES)[number];

export const SOLO_COMMANDERS: Readonly<
  Record<SoloDifficulty, readonly string[]>
> = {
  1: ['Captain Fearce', 'Captain Sky', 'Captain Astaurion'],
  2: ['Major Havok', 'Major Key', 'Major Tom'],
  3: ['Commander Frakes', 'Commander Cushing', 'Commander Olmos'],
};

export type SoloCommander = (typeof SOLO_COMMANDERS)[SoloDifficulty][number];

export const SOLO_COMMANDER_TRANSLATION_KEYS: Readonly<
  Record<SoloCommander, string>
> = {
  'Captain Fearce': 'captain-fearce',
  'Captain Sky': 'captain-sky',
  'Captain Astaurion': 'captain-astaurion',
  'Major Havok': 'major-havok',
  'Major Key': 'major-key',
  'Major Tom': 'major-tom',
  'Commander Frakes': 'commander-frakes',
  'Commander Cushing': 'commander-cushing',
  'Commander Olmos': 'commander-olmos',
};

export function isSoloDifficulty(value: number): value is SoloDifficulty {
  return SOLO_DIFFICULTIES.some((difficulty) => difficulty === value);
}

export interface AndromedasEdgeSetup {
  startingPlayer: number | null;
  soloCommander: string | null;
  players: string[][];
}

export function randomizeAndromedasEdgeSetup(
  playerCount: number,
  soloDifficulty: SoloDifficulty = 1,
): AndromedasEdgeSetup {
  if (!Number.isInteger(playerCount) || playerCount < 1 || playerCount > 4) {
    throw new RangeError("Andromeda's Edge supports 1 to 4 players.");
  }
  if (!isSoloDifficulty(soloDifficulty)) {
    throw new RangeError('Invalid solo difficulty.');
  }

  const factions: string[] = [...FACTIONS];
  for (let index = factions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [factions[index], factions[swapIndex]] = [
      factions[swapIndex],
      factions[index],
    ];
  }

  return {
    startingPlayer:
      playerCount === 1 ? null : Math.floor(Math.random() * playerCount) + 1,
    soloCommander:
      playerCount === 1
        ? SOLO_COMMANDERS[soloDifficulty][
            Math.floor(Math.random() * SOLO_COMMANDERS[soloDifficulty].length)
          ]
        : null,
    players: Array.from({ length: playerCount }, (_, index) =>
      factions.slice(index * 3, index * 3 + 3),
    ),
  };
}
