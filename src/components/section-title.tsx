export function SectionTitle({ eyebrow, title, copy, centered = false }: { eyebrow?: string; title: string; copy?: string; centered?: boolean }) {
  return <div className={`section-title ${centered ? "text-center" : ""}`}>
    {eyebrow && <p className="eyebrow"><span />{eyebrow}<span /></p>}
    <h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}
  </div>;
}
