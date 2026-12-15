import { Injectable } from '@angular/core';

export type SealifeClass = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface SealifeType {
  id: string;
  class: SealifeClass;
}

export const SEALIFE_CLASSES: readonly SealifeClass[] = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
];

export const SEALIFE_CLASS_LIMITS: Readonly<Record<SealifeClass, number>> = {
  A: 2,
  B: 2,
  C: 3,
  D: 2,
  E: 3,
  F: 1,
};

export const SEALIFE_TYPES: readonly SealifeType[] = [
  { id: 'A1', class: 'A' },
  { id: 'A2', class: 'A' },
  { id: 'A3', class: 'A' },
  { id: 'A4', class: 'A' },
  { id: 'B1', class: 'B' },
  { id: 'B2', class: 'B' },
  { id: 'B3', class: 'B' },
  { id: 'B4', class: 'B' },
  { id: 'C1', class: 'C' },
  { id: 'C2', class: 'C' },
  { id: 'C3', class: 'C' },
  { id: 'C4', class: 'C' },
  { id: 'D1', class: 'D' },
  { id: 'D2', class: 'D' },
  { id: 'D3', class: 'D' },
  { id: 'D4', class: 'D' },
  { id: 'E1', class: 'E' },
  { id: 'E2', class: 'E' },
  { id: 'E3', class: 'E' },
  { id: 'E4', class: 'E' },
  { id: 'F1', class: 'F' },
  { id: 'F2', class: 'F' },
];

@Injectable({ providedIn: 'root' })
export class RiffweltenConfigService {
  randomizeSealifeTypes(): SealifeType[] {
    const shuffledTypes = this.shuffle([...SEALIFE_TYPES]);
    const selectedTypes: SealifeType[] = [];
    const classCounts: Record<SealifeClass, number> = {
      A: 0,
      B: 0,
      C: 0,
      D: 0,
      E: 0,
      F: 0,
    };

    const fType = shuffledTypes.find((type) => type.class === 'F');
    if (!fType) {
      throw new Error('At least one Class F Sealife tile must be available.');
    }

    selectedTypes.push(fType);
    classCounts.F = 1;

    for (const type of shuffledTypes) {
      if (selectedTypes.length === 10) {
        break;
      }

      if (type.class === 'F') {
        continue;
      }

      const classLimit = SEALIFE_CLASS_LIMITS[type.class];
      if (classLimit !== undefined && classCounts[type.class] < classLimit) {
        selectedTypes.push(type);
        classCounts[type.class] += 1;
      }
    }

    if (selectedTypes.length !== 10) {
      throw new Error('Unable to select 10 Sealife tile types within the class limits.');
    }

    return selectedTypes.sort(
      (left, right) =>
        SEALIFE_CLASSES.indexOf(left.class) -
        SEALIFE_CLASSES.indexOf(right.class),
    );
  }

  private shuffle<T>(items: T[]): T[] {
    for (let index = items.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
    }

    return items;
  }
}
