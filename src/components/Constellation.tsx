import { content, type PortfolioPage } from "@/data/content";
import Star from "./Star";
export default function Constellation({ onSelect }: { onSelect: (page: PortfolioPage) => void }) {
  return (
    <div className="constellation" aria-label="Explore Sanu’s constellation">
      <svg className="constellation-lines desktop-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true"><path d="M160 285 L360 140 L600 245 L830 120 L790 395 L600 245" /><path className="chart-guide" d="M160 285 L790 395 M360 140 L830 120" /></svg>
      <svg className="constellation-lines mobile-lines" viewBox="0 0 100 500" preserveAspectRatio="none" aria-hidden="true"><path d="M50 60 L50 155 L50 250 L50 345 L50 440" /></svg>
      <div className="orbit orbit-outer" aria-hidden="true" /><div className="orbit orbit-inner" aria-hidden="true" />
      <span className="chart-note" aria-hidden="true">{content.chartNote}</span>
      {content.pages.map((page, index) => <Star key={page.id} page={page} index={index} onSelect={onSelect} />)}
    </div>
  );
}
