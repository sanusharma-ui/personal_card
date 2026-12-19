import type { PortfolioPage } from "@/data/content";
import type { CSSProperties } from "react";
export default function Star({ page, index, onSelect }: { page: PortfolioPage; index: number; onSelect: (page: PortfolioPage) => void }) {
  return (
    <button className={`star star-${page.id}`} id={`star-${page.id}`} style={{ "--x": `${page.x}%`, "--y": `${page.y}%`, "--mobile-y": `${12 + index * 19}%` } as CSSProperties} onClick={() => onSelect(page)} aria-label={`Explore ${page.label}`} aria-haspopup="dialog">
      <span className="star-target" aria-hidden="true"><span className="star-flare" /><span className="star-core" /></span>
      <span className="star-label">{page.label}<span className="star-hint">{page.hint}</span></span>
    </button>
  );
}
