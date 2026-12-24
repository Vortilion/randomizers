export function randomStartingPlayer(playerCount: number): number {
  return Math.floor(Math.random() * playerCount) + 1;
}
