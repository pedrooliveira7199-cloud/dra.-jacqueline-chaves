const egg = "M0,-18 C11,-18 15,-6 13,3 C11,12 5,18 0,18 C-5,18 -11,12 -13,3 C-15,-6 -11,-18 0,-18Z";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden="true">
      <g transform="translate(24 24) rotate(-10)">
        <path d={egg} className="fill-rose-soft" />
      </g>
      <g transform="translate(40 23) rotate(10)">
        <path d={egg} className="fill-pink" fillOpacity={0.88} />
      </g>
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-10 w-12 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.15rem] font-semibold tracking-[0.04em] ${light ? "text-background" : "text-foreground"}`}
        >
          Dra. Jacqueline Chaves
        </span>
        <span
          className={`mt-1 text-[0.62rem] font-medium uppercase tracking-[0.32em] ${light ? "text-background/70" : "text-muted-foreground"}`}
        >
          Odontologia
        </span>
      </span>
    </span>
  );
}
