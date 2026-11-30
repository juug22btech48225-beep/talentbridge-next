/** Slow editorial ticker. Pure CSS, pauses for reduced motion. */
export default function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap">
          <span>{t}</span><span className="h-2 w-2 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`overflow-hidden border-y border-white/10 py-6 ${className}`}>
      <div className="flex w-max text-[clamp(1.6rem,4vw,3.4rem)] font-bold tracking-[-0.03em]" style={{ animation: 'marquee 38s linear infinite' }}>
        {row(false)}{row(true)}
      </div>
    </div>
  );
}
