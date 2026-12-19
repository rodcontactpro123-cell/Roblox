// Curated 2008-2019 Place IDs + offline fallback metadata.
// Live data replaces this when Roblox APIs respond. Any ID that resolves to a game
// created after 2019-12-31 is dropped by the era filter. Verify odd IDs at roblox.com/games/<id>.
export interface Seed { placeId: number; name: string; creator: string; genre: string; created: string; playing: number; likes: number; maxPlayers: number; visits: number; desc: string }
const s = (placeId: number, name: string, creator: string, genre: string, year: number, playing: number, likes: number, maxPlayers = 30, visits = 100_000_000, desc = ''): Seed =>
  ({ placeId, name, creator, genre, created: `${year}-06-01T00:00:00Z`, playing, likes, maxPlayers, visits, desc: desc || `${name} by ${creator}. A classic from the ${year} era of Roblox.` });

export const CURATED: Seed[] = [
  s(606849621, 'Jailbreak', 'Badimo', 'Town and City', 2017, 30501, 0.88, 28, 5_000_000_000),
  s(142823291, 'Murder Mystery 2', 'Nikilis', 'Horror', 2014, 11687, 0.92, 12, 3_000_000_000),
  s(192800, 'Work at a Pizza Place', 'Dued1', 'Town and City', 2008, 9200, 0.93, 12, 3_500_000_000),
  s(292439477, 'Phantom Forces', 'StyLiS Studios', 'FPS', 2015, 11147, 0.91, 48, 1_300_000_000),
  s(189707, 'Natural Disaster Survival', 'Stickmasterluke', 'Adventure', 2008, 3858, 0.90, 20, 2_000_000_000),
  s(370731277, 'MeepCity', 'alexnewtron', 'Town and City', 2016, 10250, 0.88, 20, 3_000_000_000),
  s(69184822, 'Theme Park Tycoon 2', 'Den_S', 'Building', 2014, 3100, 0.91, 12, 800_000_000),
  s(920587237, 'Adopt Me!', 'DreamCraft', 'Town and City', 2017, 13762, 0.85, 48, 25_000_000_000),
  s(735030788, 'Royale High', 'callmehbob', 'RPG', 2017, 8000, 0.87, 30, 6_000_000_000),
  s(1537690962, 'Bee Swarm Simulator', 'Onett', 'Adventure', 2018, 9300, 0.94, 12, 1_800_000_000),
  s(13822889, 'Lumber Tycoon 2', 'Defaultio', 'Building', 2012, 9625, 0.87, 12, 1_500_000_000),
  s(286090429, 'Arsenal', 'ROLVe Community', 'FPS', 2015, 12000, 0.87, 12, 6_000_000_000),
  s(183364845, 'Speed Run 4', 'Jamesbot', 'Obby', 2014, 1500, 0.92, 20, 300_000_000),
  s(477176949, 'Epic Minigames', 'Aperture Labs', 'Party', 2016, 1800, 0.9, 20, 700_000_000),
  s(738339342, 'Flood Escape 2', 'crazyblox', 'Adventure', 2017, 3200, 0.9, 12, 900_000_000),
  s(537413528, 'Build A Boat For Treasure', 'Chillz Studios', 'Building', 2016, 23900, 0.93, 20, 4_500_000_000),
  s(171391948, 'Vehicle Simulator', 'Ghostt', 'Town and City', 2014, 6827, 0.88, 30, 600_000_000),
  s(1962086868, 'Tower of Hell', 'YXCeptional Studios', 'Obby', 2018, 28000, 0.84, 25, 12_000_000_000),
  s(893973440, 'Flee the Facility', 'A.W. Games', 'Horror', 2017, 28900, 0.92, 12, 3_000_000_000),
  s(185655149, 'Welcome to Bloxburg', 'Coeptus', 'Town and City', 2014, 150700, 0.94, 25, 5_000_000_000),
  s(155615604, 'Prison Life', 'Aesthetical', 'FPS', 2015, 4532, 0.89, 36, 1_100_000_000),
  s(3956818381, 'Ninja Legends', 'Scriptbloxian Studios', 'Fighting', 2019, 27800, 0.92, 20, 1_300_000_000),
  s(1224212277, 'Mad City', 'Schwifty Studios', 'Town and City', 2019, 14100, 0.81, 30, 1_500_000_000),
  s(914010731, 'Ro-Ghoul', 'Ro-Ghoul Dev', 'RPG', 2018, 7200, 0.89, 25, 900_000_000),
  s(2262441883, 'Mining Simulator', 'Roblox Studio Team', 'Adventure', 2018, 2400, 0.93, 20, 400_000_000),
  s(2753915549, 'Blox Fruits', 'Gamer Robot Inc', 'Fighting', 2019, 311500, 0.94, 12, 8_000_000_000),
  s(4623386862, 'Piggy', 'MiniToon', 'Horror', 2020, 134100, 0.91, 12, 9_000_000_000) // post-2019: will be filtered
];
