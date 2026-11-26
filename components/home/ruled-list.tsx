/**
 * Lista con reglas: cada ítem en una línea con un guion en monoespaciada, en el mismo
 * lenguaje que la lista de servicios del hero. Los "datos" cierran la lista en negrita.
 */
export default function RuledList({ items, facts = [], className = '' }: { items: string[]; facts?: [string, string][]; className?: string }) {
  return (
    <ul className={`max-w-[440px] border-t border-t-border-light/60 ${className}`}>
      {items.map((it) => (
        <li key={it} className="flex items-baseline gap-4 py-2.5 border-b border-t-border-light/60">
          <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">—</span>
          <span className="text-[15px] md:text-base text-t-text">{it}</span>
        </li>
      ))}
      {facts.map(([n, l]) => (
        <li key={l} className="flex items-baseline gap-4 py-2.5 border-b border-t-border-light/60">
          <span className="font-black text-[1.15rem] leading-none tracking-[-0.03em] text-t-text">{n}</span>
          <span className="text-[15px] md:text-base font-medium text-t-text">{l}</span>
        </li>
      ))}
    </ul>
  )
}
