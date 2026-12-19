export interface Game {
  placeId: number; universeId: number; name: string; description: string; creator: string;
  genre: string; created: string; maxPlayers: number; playing: number; visits: number;
  favorites: number; up: number; down: number; iconUrl: string | null;
}
export const ratio = (g: Game) => (g.up + g.down > 0 ? g.up / (g.up + g.down) : 0);
export const fmt = (n: number) =>
  n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 1 : 1) + 'K' : String(n);
