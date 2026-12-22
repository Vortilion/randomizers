export type EarthMode = 'beginner' | 'standard' | 'advanced';
export type Card = readonly [string, string];

export interface PlayerSetup {
  islands: Card[];
  climates: Card[];
  ecosystems: Card[];
}

export interface EarthSetup {
  fauna: string[];
  ecosystems: string[];
  players: PlayerSetup[];
  startingPlayer: number;
}

export const FAUNA: readonly Card[] = [
  ['Küstenseeschwalbe', 'Regenbogen-Schild-Wanze'],
  ['Kurzschnabeligel', 'Eisvogel'],
  ['Sibirischer Tiger', 'Borneo-Orang-Utan'],
  ['Tüpfelhyäne', 'Grüner Leguan'],
  ['Weißkopfseeadler', 'Königsspecht'],
  ['Eurasisches Eichhörnchen', 'Gelbbauchmurmeltier'],
  ['Leopard', 'Papageitaucher'],
  ['Feuersalamander', 'Pantherchamäleon'],
  ['Insel-Bambusotter', 'Königspinguin'],
  ['Amerikanischer Bison', 'Rothirsch'],
  ['Westliche Honigbiene', 'Afrikanischer Elefant'],
  ['Riesenelch', 'Braunkehl-Faultier'],
  ['Regenwurm', 'Europäischer Maulwurf'],
  ['Wolf', 'Siebenpunktmarienkäfer'],
  ['Asiatische Weberameise', 'Andenkondor'],
  ['Braunbär', 'Rotaugenlaubfrosch'],
  ['Cairns-Vogelfalter', 'Giraffe'],
  ['Steppenzebra', 'Puma'],
  ['Berggorilla', 'Weißschwanzgnu'],
  ['Polarfuchs', 'Mississippi-Alligator'],
  ['Brautente', 'Siamesischer Nashornkäfer'],
  ['Schleiereule', 'Talamanca-Kolibri'],
  ['Soldatenheuschrecke', 'Wildschwein'],
];

export const ISLANDS: readonly Card[] = [
  ['La Palma', 'Metis Shoal'],
  ['Jamaika', 'Kyushu'],
  ['Island', 'Moorea'],
  ['Lombok', 'Hawaii'],
  ['Luzon', 'Nishinoshima'],
  ['Kunahir', 'Jan Mayen'],
  ['Nisyros', 'Deception'],
  ['Barren Island', 'Santorini'],
  ['Fogo', 'Whakaari'],
  ['Vulcano', 'Kauai'],
];

export const CLIMATES: readonly Card[] = [
  ['Tropenmonsun', 'Tundra'],
  ['Kaltes Mittelmeerklima', 'Westküsten-Seeklima'],
  ['Tropensavanne', 'Hemiboreal'],
  ['Wüste', 'Heißer kontinentaler Sommer'],
  ['Boreal', 'Dauerfrost'],
  ['Tropischer Regenwald', 'Kalttropisches Gebirgsklima'],
  ['Arid', 'Feuchte Subtropen'],
  ['Subpolares Ozeanklima', 'Heißes Mittelmeerklima'],
  ['Semi-Arid', 'Trockenes, subpolares Ozeanklima'],
  ['Ozeanklima', 'Subtropisches Gebirgsklima'],
];

export const ECOSYSTEMS: readonly Card[] = [
  ['Tai Poutini', 'Madagaskar'],
  ['Yagishiri', 'Australischer Wald'],
  ['Mbeliling', 'Atlasgebirge'],
  ['Sierra Nevada', 'Yuanjiang Savanne'],
  ['Yellowstone (Vulkan)', 'Angat Watershed'],
  ['Tangkoko', 'Sibirische Taiga'],
  ['Berg Valin', 'Baschkirischer Nationalpark'],
  ['Knysna-Amatole', 'Jiuzhaigou'],
  ['Réunion', 'Sakurajima'],
  ['Kilimandscharo', 'Indischer Immergrüner Wald'],
  ['Bhutan Regenwald', 'Arabische Wüste'],
  ['Tasmanischer Regenwald', 'Batanta'],
  ['Aconcagua', 'Mauna Kea'],
  ['Okavango-Delta', 'Serengeti'],
  ['Schwarzwald', 'Daintree'],
  ['Tongass-Nationalforst', 'Bwindi-Regenwald'],
  ['Thai Hochland', 'Sudd'],
  ['Nildelta', 'Rocky Mountains'],
  ['New Guinea-Regenwald', 'Atacama-Wüste'],
  ['Große Steppe', 'Florida Buschland'],
  ['Große Ungarische Steppe', 'Caerlaverock Naturreservat'],
  ['Denali Nationalpark', 'Namibische Wüste'],
  ['Borneo Flachland Regenwald', 'Amazonas-Regenwald'],
  ['Großes Becken', 'MacMillan-Park'],
  ['Lonely Island', 'Twin Islands'],
  ['Odisha Semi-Evergreen', 'Irati'],
  ['Himalaya', 'Alpen'],
  ['Monts Chic-Chocs', 'Finnischer Schneewald'],
  ['Waiotapu', 'Ngorongoro-Krater'],
  ['Monteverde (Biol. Reservat)', 'Everglades'],
  ['Great Plains', 'Antarktis'],
  ['Redwood Nationalpark', 'Kongo-Regenwald'],
];

function shuffled<T>(cards: readonly T[]): T[] {
  const result = [...cards];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function randomSide(card: Card): string {
  return card[Math.random() < 0.5 ? 0 : 1];
}

export function randomizeEarthSetup(playerCount: number, mode: EarthMode): EarthSetup {
  if (!Number.isInteger(playerCount) || playerCount < 1 || playerCount > 5) {
    throw new RangeError('Earth requires 1 to 5 players.');
  }
  if (playerCount === 1 && mode !== 'standard') {
    throw new RangeError('Solo mode requires the standard setup.');
  }

  const cardsPerPlayer = mode === 'advanced' ? 2 : 1;
  const islands = shuffled(ISLANDS);
  const climates = shuffled(CLIMATES);
  const ecosystems = shuffled(ECOSYSTEMS);
  const sharedEcosystems = mode === 'beginner' ? [] : ecosystems.splice(0, 2).map(randomSide);
  const players = Array.from({ length: playerCount }, () => ({
    islands: islands.splice(0, cardsPerPlayer),
    climates: climates.splice(0, cardsPerPlayer),
    ecosystems: mode === 'beginner' ? [] : ecosystems.splice(0, cardsPerPlayer),
  }));

  return {
    fauna: shuffled(FAUNA).slice(0, 4).map(randomSide),
    ecosystems: sharedEcosystems,
    players,
    startingPlayer: Math.floor(Math.random() * playerCount) + 1,
  };
}
