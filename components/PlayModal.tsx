'use client';

export function PlayModal({ placeId, name, onClose, onLaunch }: { placeId: number; name: string; onClose: () => void; onLaunch: () => void }) {
  const webPlay = () => {
    onLaunch();
    const w = 1000, h = 720;
    const left = Math.round(window.screenX + (window.outerWidth - w) / 2);
    const top = Math.round(window.screenY + (window.outerHeight - h) / 2);
    window.open(`https://www.roblox.com/games/${placeId}`, 'roblox_web_play', `popup=yes,width=${w},height=${h},left=${left},top=${top}`);
  };
  const desktop = () => {
    onLaunch();
    window.location.href = `roblox-player:1+launchmode:play+placeId:${placeId}`;
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={onClose} role="dialog" aria-modal="true">
      <div className="bg-card text-ink w-full max-w-[460px] shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="bg-nav text-white px-4 py-2 font-semibold flex justify-between">
          <span>Launch {name}</span><button onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="p-4 text-[14px]">
          <p className="mb-3">Stay logged in to <b>roblox.com</b> in this browser. This site never asks for your password or .ROBLOSECURITY cookie, so Roblox handles sign-in itself.</p>
          <button onClick={webPlay} className="w-full bg-play text-white font-semibold text-[16px] py-2 mb-2 hover:brightness-110">Play in Browser (Web Play)</button>
          <button onClick={desktop} className="w-full border border-line bg-page text-ink font-semibold py-2 hover:brightness-95">Launch Desktop Client</button>
          <p className="mt-3 text-[12px] text-mute">Desktop launch needs the Roblox player installed. If nothing opens, use Web Play.</p>
        </div>
      </div>
    </div>
  );
}
