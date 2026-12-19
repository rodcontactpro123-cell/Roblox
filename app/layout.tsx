import type { Metadata } from 'next';
import { Source_Sans_3 } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Shell } from '@/components/Shell';

// Source Sans 3 is Google's renamed Source Sans Pro (same design).
const ssp = Source_Sans_3({ subsets: ['latin'], weight: ['300', '400', '600', '700'], variable: '--font-ssp' });
export const metadata: Metadata = { title: 'Roblox Retro 2017–2019', description: 'Retro game discovery portal' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={ssp.variable}>
      <body className="font-sans"><Providers><Shell>{children}</Shell></Providers></body>
    </html>
  );
}
