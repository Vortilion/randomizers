export type ScoringCategory = 'forest' | 'water-farm' | 'village' | 'general';
export type MapSide = 'A' | 'B';

export interface ScoringCard {
  id: string;
  category: ScoringCategory;
}

export interface KartographSetup {
  mapSide: MapSide;
  cards: ScoringCard[];
}

export const SCORING_CARDS: Readonly<Record<ScoringCategory, readonly string[]>> = {
  forest: ['sentinel-wood', 'treetower', 'greenbough', 'stoneside-forest'],
  'water-farm': ['canal-lake', 'golden-granary', 'mages-valley', 'shoreside-expanse'],
  village: ['wildholds', 'greengold-plains', 'great-city', 'shieldgate'],
  general: ['borderlands', 'broken-road', 'lost-barony', 'cauldrons'],
};

export function randomizeKartographSetup(): KartographSetup {
  const cards = (Object.keys(SCORING_CARDS) as ScoringCategory[]).map((category) => {
    const options = SCORING_CARDS[category];
    return { id: options[Math.floor(Math.random() * options.length)], category };
  });

  for (let index = cards.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[swapIndex]] = [cards[swapIndex], cards[index]];
  }

  return { mapSide: Math.random() < 0.5 ? 'A' : 'B', cards };
}
