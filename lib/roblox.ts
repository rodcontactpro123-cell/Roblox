import { CURATED, Seed } from './curated';
import { Game } from './types';

export const CUTOFF = Date.parse('2019-12-31T23:59:59Z');
const REVAL = { next: { revalidate: 300 } } as const;

async function getJson<T = any>(url: string): Promise<T> {
  const r = await fetch(url, { ...REVAL, headers: { Accept: 'application/json' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}
const chunk = <T,>(a: T[], n = 50) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 2);

export async function resolveUniverse(placeId: number): Promise<number | null> {
  try { const d = await getJson(`https://apis.roblox.com/universes/v1/places/${placeId}/universe`); return d.universeId ?? null; }
  catch { return null; }
}

/** Fetch details + votes + icons for universe IDs, then apply the strict era filter. */
export async function hydrate(universeIds: number[]): Promise<Game[]> {
  const out: Game[] = [];
  for (const ids of chunk(universeIds)) {
    const q = ids.join(',');
    const [det, votes, icons] = await Promise.all([
      getJson(`https://games.roblox.com/v1/games?universeIds=${q}`),
      getJson(`https://games.roblox.com/v1/games/votes?universeIds=${q}`).catch(() => ({ data: [] })),
      getJson(`https://thumbnails.roblox.com/v1/games/icons?universeIds=${q}&returnPolicy=PlaceHolder&size=256x256&format=Png&isCircular=false`).catch(() => ({ data: [] }))
    ]);
    const v = new Map<number, any>((votes.data ?? []).map((x: any) => [x.id, x]));
    const i = new Map<number, any>((icons.data ?? []).map((x: any) => [x.targetId, x]));
    for (const d of det.data ?? []) {
      if (!d.created || Date.parse(d.created) > CUTOFF) continue; // strict era cutoff
      out.push({
        placeId: d.rootPlaceId, universeId: d.id, name: d.name, description: d.description ?? '',
        creator: d.creator?.name ?? 'Unknown', genre: d.genre ?? 'All', created: d.created,
        maxPlayers: d.maxPlayers ?? 0, playing: d.playing ?? 0, visits: d.visits ?? 0,
        favorites: d.favoritedCount ?? 0, up: v.get(d.id)?.upVotes ?? 0, down: v.get(d.id)?.downVotes ?? 0,
        iconUrl: i.get(d.id)?.imageUrl ?? null
      });
    }
  }
  return out;
}

function fromSeed(s: Seed): Game {
  const total = 100000;
  return {
    placeId: s.placeId, universeId: 0, name: s.name, description: s.desc, creator: s.creator, genre: s.genre,
    created: s.created, maxPlayers: s.maxPlayers, playing: s.playing, visits: s.visits,
    favorites: Math.round(s.visits / 200), up: Math.round(total * s.likes), down: Math.round(total * (1 - s.likes)), iconUrl: null
  };
}
export const fallbackGames = (): Game[] => CURATED.filter((s) => Date.parse(s.created) <= CUTOFF).map(fromSeed);

export async function getCuratedGames(): Promise<{ games: Game[]; source: 'live' | 'cache' }> {
  try {
    const resolved = await Promise.all(CURATED.map(async (s) => [s, await resolveUniverse(s.placeId)] as const));
    const ok = resolved.filter(([, u]) => u);
    if (ok.length < 5) throw new Error('rate limited');
    const live = await hydrate(ok.map(([, u]) => u as number));
    const byUniverse = new Map(live.map((g) => [g.universeId, g]));
    const games: Game[] = [];
    for (const [seed, uid] of resolved) {
      if (uid) {
        const g = byUniverse.get(uid);
        // Guard against a wrong seed ID: live title must share a word with the seed title.
        if (g && words(g.name).some((w) => words(seed.name).includes(w))) games.push(g);
        // else: filtered by era (created after 2019) or ID mismatch -> excluded
      } else if (Date.parse(seed.created) <= CUTOFF) games.push(fromSeed(seed)); // unresolved -> cached copy
    }
    return { games, source: 'live' };
  } catch {
    return { games: fallbackGames(), source: 'cache' };
  }
}

export async function getGameByPlace(placeId: number): Promise<Game | null> {
  const uid = await resolveUniverse(placeId);
  if (uid) { const [g] = await hydrate([uid]); if (g) return g; }
  const seed = CURATED.find((s) => s.placeId === placeId && Date.parse(s.created) <= CUTOFF);
  return seed ? fromSeed(seed) : null;
}

/** Live search; post-2019 games never come back. */
export async function searchGames(q: string): Promise<Game[]> {
  const needle = q.trim().toLowerCase();
  const local = fallbackGames().filter((g) => g.name.toLowerCase().includes(needle));
  try {
    const d = await getJson(`https://games.roblox.com/v1/games/list?model.keyword=${encodeURIComponent(q)}&model.maxRows=24`);
    const ids: number[] = (d.games ?? []).map((g: any) => g.universeId).filter(Boolean);
    if (!ids.length) return local;
    return await hydrate(ids); // hydrate() enforces the 2019 cutoff
  } catch { return local; }
}
