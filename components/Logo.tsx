export function Logo() {
  // 2017 wordmark with the tilted square "O"
  return (
    <span className="flex items-center text-[22px] font-black tracking-tight text-white leading-none select-none">
      R<span className="relative inline-block w-[17px] h-[17px] mx-[1px]">
        <span className="absolute inset-0 rotate-[-18deg] bg-white" />
        <span className="absolute inset-[5px] rotate-[-18deg] bg-nav" />
      </span>BL
      <span className="relative inline-block w-[17px] h-[17px] mx-[1px]">
        <span className="absolute inset-0 rotate-[-18deg] bg-white" />
        <span className="absolute inset-[5px] rotate-[-18deg] bg-nav" />
      </span>X
    </span>
  );
}
export function RobuxIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="R$">
      <circle cx="12" cy="12" r="12" fill="#00b06f" />
      <text x="12" y="16.2" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">R$</text>
    </svg>
  );
}
