export default function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line dark:border-lineDark bg-ink text-paper dark:bg-surfaceDark py-3.5">
      <div className="flex whitespace-nowrap animate-marquee motion-reduce:animate-none">
        {doubled.map((item, i) => (
          <span key={i} className="mx-6 text-[12px] font-mono uppercase tracking-widest2 flex items-center gap-6">
            {item}
            <span aria-hidden="true" className="text-stone">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
