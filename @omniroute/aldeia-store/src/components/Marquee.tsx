interface Props {
  items: string[];
  variant?: "ink" | "paper";
}

export default function Marquee({ items, variant = "paper" }: Props) {
  const doubled = [...items, ...items];
  return (
    <div
      className={[
        "relative w-full overflow-hidden border-y border-ink/10 py-3 my-12",
        variant === "ink" ? "bg-ink text-paper" : "bg-paper text-ink",
      ].join(" ")}
      aria-label="Anúncios"
    >
      <div className="flex gap-12 whitespace-nowrap animate-marquee motion-reduce:animate-none will-change-transform">
        {doubled.map((it, i) => (
          <span key={i} className="font-mono text-xs uppercase tracking-widest">
            ★ {it}
          </span>
        ))}
      </div>
    </div>
  );
}
