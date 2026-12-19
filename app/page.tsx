'use client';
import { useApp } from '@/components/Providers';
import { Shelf } from '@/components/GameCard';

const FRIENDS = ['gelf', 'Stolen', 'kate', 'TotallyReal', 'Aura_AS', 'ShadowFlare', 'ronx', 'neteryahu', 'SumTinWong', 'Blox_Fan', 'Angel', 'bigfart'];
const COLORS = ['#6d4c41', '#c62828', '#1565c0', '#6a1b9a', '#2e7d32', '#ef6c00', '#00838f', '#ad1457'];

export default function Home() {
  const { games, loading, recent, favs, source } = useApp();
  const byId = (ids: number[]) => ids.map((id) => games.find((g) => g.placeId === id)).filter(Boolean) as typeof games;
  const popular = [...games].sort((a, b) => b.playing - a.playing);
  const recentG = byId(recent).length ? byId(recent) : popular.slice(0, 6);
  const favG = byId(favs).length ? byId(favs) : [...games].sort((a, b) => b.visits - a.visits).slice(0, 6);
  const rec = [...games].sort((a, b) => b.up - a.up).slice(0, 12);

  return (
    <div className="flex gap-4 justify-center">
      <div className="hidden xl:block w-[120px] shrink-0"><Ad /></div>
      <div className="max-w-[900px] w-full">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-[100px] h-[100px] rounded-full bg-card shadow-card flex items-center justify-center text-5xl">🧱</div>
          <h1 className="text-[28px] font-semibold">Hello, RetroPlayer!</h1>
        </div>
        <section className="mb-5 bg-card shadow-card p-3">
          <div className="flex justify-between mb-2"><h2 className="text-[18px] font-semibold">Friends ({FRIENDS.length})</h2><span className="text-rblue text-[12px]">See All</span></div>
          <div className="flex gap-3 overflow-x-auto scroll-x">
            {FRIENDS.map((f, i) => (
              <div key={f} className="w-[64px] shrink-0 text-center">
                <div className="w-[64px] h-[64px] rounded-full flex items-center justify-center text-white text-xl font-bold" style={{ background: COLORS[i % COLORS.length] }}>{f[0].toUpperCase()}</div>
                <div className="text-[11px] mt-1 truncate">{f}</div>
              </div>
            ))}
          </div>
        </section>
        {loading ? <p className="text-mute">Loading games…</p> : (<>
          <Shelf title="Recently Played" games={recentG} />
          <Shelf title="My Favorites" games={favG} />
          <Shelf title="Recommended For You" games={rec} />
          {source === 'cache' && <p className="text-[11px] text-mute">Showing cached data (Roblox API unavailable).</p>}
        </>)}
      </div>
      <div className="hidden xl:block w-[120px] shrink-0"><Ad /></div>
    </div>
  );
}

function Ad() {
  return (
    <div className="bg-[#1b2433] text-white text-center p-3 h-[600px] flex flex-col justify-between rounded-sm">
      <div className="font-semibold text-[15px]">Get More with Builders Club on ROBLOX</div>
      <button className="bg-rblue py-1 font-semibold">Upgrade</button>
    </div>
  );
}
