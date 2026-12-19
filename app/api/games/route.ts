import { NextRequest, NextResponse } from 'next/server';
import { getCuratedGames, getGameByPlace, searchGames, fallbackGames } from '@/lib/roblox';

export const revalidate = 300;

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q');
  const placeId = req.nextUrl.searchParams.get('placeId');
  try {
    if (placeId) {
      const game = await getGameByPlace(Number(placeId));
      return game ? NextResponse.json({ game }) : NextResponse.json({ error: 'Not in 2008-2019 era' }, { status: 404 });
    }
    if (q && q.trim().length > 1) return NextResponse.json({ games: await searchGames(q), source: 'live' });
    return NextResponse.json(await getCuratedGames());
  } catch {
    return NextResponse.json({ games: fallbackGames(), source: 'cache' });
  }
}
