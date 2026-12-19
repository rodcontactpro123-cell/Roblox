'use client';
import Link from 'next/link';
import { useApp } from './Providers';

const LINKS = [['Home', '/'], ['Profile', '/'], ['Messages', '/'], ['Friends', '/'], ['Avatar', '/'], ['Inventory', '/'], ['Trade', '/'], ['Groups', '/']];

export function Sidebar() {
  const { sidebarOpen } = useApp();
  if (!sidebarOpen) return null;
  return (
    <aside className="hidden md:block w-[160px] shrink-0 bg-side border-r border-line min-h-[calc(100vh-40px)] text-[14px]">
      <div className="px-3 pt-3 pb-2 font-semibold text-[15px]">RetroPlayer</div>
      <ul>
        {LINKS.map(([t, h]) => (
          <li key={t}><Link href={h} className="flex items-center gap-2 px-3 py-[6px] hover:bg-page">
            <span className="w-3 h-3 border border-mute rounded-[3px]" />{t}</Link></li>
        ))}
      </ul>
      <div className="p-3">
        <button className="w-full bg-rblue text-white py-[6px] rounded-sm font-semibold hover:brightness-110">Upgrade Now</button>
        <div className="mt-2 text-[11px] text-mute">Builders Club</div>
        <div className="mt-4 inline-block text-[11px] font-semibold text-white bg-[#bc2b2b] rounded px-2 py-1 leading-tight">
          Era: 2017–2019 (Strict Filter)
        </div>
      </div>
    </aside>
  );
}
