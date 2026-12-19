import Link from 'next/link';
import { Game, fmt, ratio } from '@/lib/types';

export function Thumb({ g, className = '' }: { g: Game; className?: string }) {
  if (g.iconUrl) return <img src={g.iconUrl} alt={g.name} loading="lazy" className={`aspect-square w-full object-cover ${className}`} />;
  let h = 0; for (const c of g.name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return (
    <div className={`aspect-square w-full flex items-center justify-center text-white font-black text-2xl text-center p-2 ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${h} 60% 45%), hsl(${(h + 50) % 360} 60% 30%))` }}>
      {g.name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').slice(0, 2).join(' ')}
    </div>
  );
}

export function RatingBar({ value }: { value: number }) {
  const on = Math.round(value * 10);
  return (
    <div className="flex items-center gap-[2px]" title={`${Math.round(value * 100)}%`}>
      <span className="text-[11px] text-mute mr-1">👍</span>
      {Array.from({ length: 10 }, (_, i) => <span key={i} className={`h-[5px] w-[9px] ${i < on ? 'bg-thumb' : 'bg-[#bdbebe]'}`} />)}
    </div>
  );
}

export function GameCard({ g }: { g: Game }) {
  return (
    <Link href={`/games/${g.placeId}`} className="block bg-card shadow-card w-[150px] shrink-0 hover:shadow-md">
      <Thumb g={g} />
      <div className="p-[6px]">
        <div className="text-[13px] font-semibold leading-tight h-[32px] overflow-hidden">{g.name}</div>
        <div className="text-[12px] text-mute mt-[2px]">{fmt(g.playing)} Playing</div>
        <div className="mt-1"><RatingBar value={ratio(g)} /></div>
      </div>
    </Link>
  );
}

export function Shelf({ title, games, id }: { title: string; games: Game[]; id?: string }) {
  if (!games.length) return null;
  return (
    <section id={id} className="mb-5">
      <div className="flex items-baseline justify-between mb-2">
        <h2 className="text-[20px] font-semibold">{title}</h2>
        <Link href="/games" className="text-[12px] bg-card text-mute px-2 py-[2px] rounded-sm shadow-card">See All</Link>
      </div>
      <div className="flex gap-[10px] overflow-x-auto scroll-x pb-2">{games.map((g) => <GameCard key={g.placeId} g={g} />)}</div>
    </section>
  );
}
