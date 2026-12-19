'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Game } from '@/lib/types';

type Theme = 'light' | 'dark';
interface Ctx {
  theme: Theme; toggleTheme: () => void; games: Game[]; loading: boolean; source: string;
  sidebarOpen: boolean; toggleSidebar: () => void;
  recent: number[]; favs: number[]; addRecent: (id: number) => void; toggleFav: (id: number) => void;
}
const C = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(C);

function useStored(key: string): [number[], (v: number[]) => void] {
  const [v, setV] = useState<number[]>([]);
  useEffect(() => { try { setV(JSON.parse(localStorage.getItem(key) || '[]')); } catch {} }, [key]);
  return [v, (n) => { setV(n); try { localStorage.setItem(key, JSON.stringify(n)); } catch {} }];
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState('');
  const [sidebarOpen, setSidebar] = useState(true);
  const [recent, setRecent] = useStored('rr_recent');
  const [favs, setFavs] = useStored('rr_favs');

  useEffect(() => {
    if (localStorage.getItem('rr_theme') === 'dark') setTheme('dark');
    fetch('/api/games').then((r) => r.json()).then((d) => { setGames(d.games ?? []); setSource(d.source ?? ''); })
      .catch(() => {}).finally(() => setLoading(false));
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('rr_theme', theme); }, [theme]);

  const addRecent = useCallback((id: number) => setRecent([id, ...recent.filter((x) => x !== id)].slice(0, 12)), [recent, setRecent]);
  const toggleFav = useCallback((id: number) => setFavs(favs.includes(id) ? favs.filter((x) => x !== id) : [id, ...favs]), [favs, setFavs]);

  return (
    <C.Provider value={{
      theme, toggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light'), games, loading, source,
      sidebarOpen, toggleSidebar: () => setSidebar((s) => !s), recent, favs, addRecent, toggleFav
    }}>{children}</C.Provider>
  );
}
