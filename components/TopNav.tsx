'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useApp } from './Providers';
import { Logo, RobuxIcon } from './Logo';
import { Game } from '@/lib/types';

export function TopNav() {
  const { theme, toggleTheme, toggleSidebar } = useApp();
  const [q, setQ] = useState('');
  const [results, setResults] = useState<Game[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (q.trim().length < 2) { setResults([]); return; }
    const t = setTimeout(() => {
      fetch(`/api/games?q=${encodeURIComponent(q)}`).then((r) => r.json()).then((d) => setResults((d.games ?? []).slice(0, 8))).catch(() => setResults([]));
    }, 300);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <header className="sticky top-0 z-40 h-[40px] bg-nav flex items-center px-3 gap-5 text-white text-[15px]">
      <button onClick={toggleSidebar} aria-label="Toggle sidebar" className="text-xl leading-none px-1">☰</button>
      <Link href="/" aria-label="Roblox home"><Logo /></Link>
      <nav className="hidden md:flex gap-6 font-semibold">
        <Link href="/games" className="hover:opacity-80">Games</Link>
        <Link href="/games#catalog" className="hover:opacity-80">Catalog</Link>
        <Link href="/games#classics" className="hover:opacity-80">Create</Link>
        <Link href="/" className="hover:opacity-80">Robux</Link>
      </nav>
      <div className="relative flex-1 max-w-[420px]">
        <input
          value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)} placeholder="Search"
          className="w-full h-[26px] px-2 text-[13px] text-[#393b3d] bg-white placeholder:text-[#8c8c8c] rounded-sm outline-none"
        />
        {open && q.trim().length > 1 && (
          <ul className="absolute top-[28px] left-0 right-0 bg-card text-ink shadow-lg border border-line max-h-[360px] overflow-auto">
            {results.length === 0 && <li className="p-2 text-mute text-[13px]">No 2008–2019 games found</li>}
            {results.map((g) => (
              <li key={g.placeId}><Link href={`/games/${g.placeId}`} className="flex items-center gap-2 p-2 hover:bg-page">
                {g.iconUrl ? <img src={g.iconUrl} alt="" className="w-8 h-8" /> : <span className="w-8 h-8 bg-line" />}
                <span className="text-[13px] truncate">{g.name}</span></Link></li>
            ))}
          </ul>
        )}
      </div>
      <div className="ml-auto flex items-center gap-4">
        <button onClick={toggleTheme} className="text-[12px] border border-white/60 rounded px-2 h-[22px] hover:bg-white/10">
          {theme === 'light' ? '2017 Light' : '2019 Dark'}
        </button>
        <span className="hidden sm:flex items-center gap-1 text-[13px]"><RobuxIcon className="w-5 h-5" />1,053</span>
      </div>
    </header>
  );
}
