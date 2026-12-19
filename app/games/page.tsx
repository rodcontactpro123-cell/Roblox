'use client';
import { useMemo, useState } from 'react';
import { useApp } from '@/components/Providers';
import { GameCard, Shelf } from '@/components/GameCard';
import { ratio } from '@/lib/types';

export default function GamesPage() {
  const { games, loading, source } = useApp();
  const [sort, setSort] = useState('playing');

  const popular = useMemo(() => [...games].sort((a, b) => b.playing - a.playing), [games]);
  const top = useMemo(() => [...games].filter((g) => g.up + g.down > 100).sort((a, b) => ratio(b) - ratio(a)), [games]);
  const featured = useMemo(() => [...games].sort((a, b) => b.visits - a.visits).slice(0, 12), [games]);
  const classics = useMemo(() => games.filter((g) => Date.parse(g.created) >= Date.parse('2017-01-01')), [games]);
  const grid = useMemo(() => {
    const a = [...games];
    if (sort === 'rating') a.sort((x, y) => ratio(y) - ratio(x));
    else if (sort === 'newest') a.sort((x, y) => Date.parse(y.created) - Date.parse(x.created));
    else if (sort === 'name') a.sort((x, y) => x.name.localeCompare(y.name));
    else a.sort((x, y) => y.playing - x.playing);
    return a;
  }, [games, sort]);

  if (loading) return <p className="text-mute">Loading games…</p>;
  return (
    <div className="max-w-[1100px] mx-auto">
      <Shelf title="Popular" games={popular.slice(0, 12)} />
      <Shelf title="Top Rated" games={top.slice(0, 12)} />
      <Shelf title="Featured" games={featured} />
      <Shelf title="2017–2019 Classics" games={classics.slice(0, 12)} id="classics" />
      <section id="catalog">
        <div className="flex items-center gap-3 mb-2">
          <h2 className="text-[20px] font-semibold">All Games</h2>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-[28px] bg-card text-ink border border-line px-2 text-[13px]">
            <option value="playing">Popular</option><option value="rating">Top Rated</option>
            <option value="newest">Newest</option><option value="name">Name (A–Z)</option>
          </select>
        </div>
        <div className="grid gap-[10px] grid-cols-[repeat(auto-fill,150px)]">{grid.map((g) => <GameCard key={g.placeId} g={g} />)}</div>
      </section>
      {source === 'cache' && <p className="mt-3 text-[11px] text-mute">Showing cached data (Roblox API unavailable).</p>}
    </div>
  );
}
