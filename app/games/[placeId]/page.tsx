'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useApp } from '@/components/Providers';
import { Thumb } from '@/components/GameCard';
import { PlayModal } from '@/components/PlayModal';
import { Game, fmt, ratio } from '@/lib/types';

const TABS = ['About', 'Store', 'Leaderboards', 'Servers'] as const;

export default function GameDetails() {
  const { placeId } = useParams<{ placeId: string }>();
  const id = Number(placeId);
  const { games, addRecent, favs, toggleFav } = useApp();
  const [game, setGame] = useState<Game | null>(games.find((g) => g.placeId === id) ?? null);
  const [missing, setMissing] = useState(false);
  const [tab, setTab] = useState<(typeof TABS)[number]>('About');
  const [modal, setModal] = useState(false);

  useEffect(() => {
    const found = games.find((g) => g.placeId === id);
    if (found) { setGame(found); return; }
    fetch(`/api/games?placeId=${id}`).then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => setGame(d.game)).catch(() => setMissing(true));
  }, [games, id]);

  if (missing) return <p className="text-mute">This game is outside the 2008–2019 era filter or could not be found.</p>;
  if (!game) return <p className="text-mute">Loading…</p>;

  const r = ratio(game);
  const isFav = favs.includes(id);
  const servers = Math.max(1, Math.ceil(game.playing / Math.max(1, game.maxPlayers)));

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="bg-card shadow-card p-4 flex flex-col md:flex-row gap-4">
        <div className="md:w-[62%]"><Thumb g={game} className="max-h-[480px]" /></div>
        <div className="flex-1 flex flex-col">
          <h1 className="text-[28px] font-semibold leading-tight">{game.name}</h1>
          <div className="text-[14px] text-mute">By <span className="text-rblue">{game.creator}</span></div>
          <div className="mt-auto">
            <button onClick={() => setModal(true)} className="w-full h-[52px] bg-play text-white text-[22px] font-semibold rounded-sm hover:brightness-110">Play</button>
            <div className="mt-3 flex items-center gap-3 text-[13px]">
              <button onClick={() => toggleFav(id)} className={isFav ? 'text-[#f5a623]' : 'text-mute'} aria-label="Favorite">★ {fmt(game.favorites + (isFav ? 1 : 0))}</button>
              <span>👍</span>
              <div className="flex-1 h-[6px] bg-[#e04a4a]"><div className="h-full bg-thumb" style={{ width: `${r * 100}%` }} /></div>
              <span>👎</span>
            </div>
            <div className="flex justify-between text-[12px] text-mute mt-1"><span>{fmt(game.up)}</span><span>{Math.round(r * 100)}%</span><span>{fmt(game.down)}</span></div>
          </div>
        </div>
      </div>

      <div className="mt-3 bg-card shadow-card flex">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`flex-1 py-3 text-[15px] border-b-[3px] ${tab === t ? 'border-rblue font-semibold' : 'border-transparent text-mute'}`}>{t}</button>
        ))}
      </div>

      <div className="mt-3 bg-card shadow-card p-4 text-[14px] whitespace-pre-wrap">
        {tab === 'About' && (<>
          <h2 className="text-[20px] font-semibold mb-2">Description</h2>
          <p className="mb-4">{game.description || 'No description.'}</p>
          <dl className="grid grid-cols-2 gap-y-1 max-w-[420px]">
            <dt className="text-mute">Created</dt><dd>{new Date(game.created).toLocaleDateString()}</dd>
            <dt className="text-mute">Max Players</dt><dd>{game.maxPlayers}</dd>
            <dt className="text-mute">Genre</dt><dd>{game.genre}</dd>
            <dt className="text-mute">Playing</dt><dd>{game.playing.toLocaleString()}</dd>
            <dt className="text-mute">Visits</dt><dd>{game.visits.toLocaleString()}</dd>
          </dl>
        </>)}
        {tab === 'Store' && <p className="text-mute">No game passes or developer products are listed for this game.</p>}
        {tab === 'Leaderboards' && <p className="text-mute">Leaderboards are stored inside the game. Join a server to see them.</p>}
        {tab === 'Servers' && (<>
          <h2 className="text-[20px] font-semibold mb-2">Active Servers</h2>
          <p>{game.playing.toLocaleString()} players online across roughly {servers.toLocaleString()} servers (estimated, up to {game.maxPlayers} players each).</p>
        </>)}
      </div>

      {modal && <PlayModal placeId={id} name={game.name} onClose={() => setModal(false)} onLaunch={() => addRecent(id)} />}
    </div>
  );
}
