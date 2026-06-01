export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-border py-5 select-none">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap will-change-transform">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl text-muted">
            {item}
            <span className="text-accent">{"\u00A7"}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
