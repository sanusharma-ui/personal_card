"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { content, type PortfolioPage } from "@/data/content";
import Starfield from "./Starfield";
import Constellation from "./Constellation";
import Panel from "./Panel";
export default function Observatory() {
  const [active, setActive] = useState<PortfolioPage | null>(null);
  const [entered, setEntered] = useState(false);
  const [origin, setOrigin] = useState({ x: "50%", y: "50%" });
  const lastStar = useRef<string | null>(null);
  const currentRoute = useRef<string | null>(null);
  const syncHash = useCallback(() => {
    const page = content.pages.find((item) => `#${item.id}` === window.location.hash) ?? null;
    if (currentRoute.current !== (page?.id ?? null)) setEntered(false);
    currentRoute.current = page?.id ?? null;
    setActive(page);
    document.title = page ? `${page.label} · ${content.name}` : content.title;
    if (page) {
      lastStar.current = page.id;
      const star = document.getElementById(`star-${page.id}`);
      const scene = document.querySelector<HTMLElement>(".sky-scene");
      if (star && scene && !scene.inert) {
        const rect = star.getBoundingClientRect(), bounds = scene.getBoundingClientRect();
        setOrigin({ x: `${rect.left + rect.width / 2 - bounds.left}px`, y: `${rect.top + rect.height / 2 - bounds.top}px` });
      }
    }
    else if (lastStar.current) requestAnimationFrame(() => document.getElementById(`star-${lastStar.current}`)?.focus({ preventScroll: true }));
  }, []);
  useEffect(() => {
    const initial = requestAnimationFrame(syncHash);
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => { cancelAnimationFrame(initial); window.removeEventListener("hashchange", syncHash); window.removeEventListener("popstate", syncHash); };
  }, [syncHash]);
  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setEntered(true), reduced ? 0 : 420);
    return () => { window.clearTimeout(timer); };
  }, [active]);
  const select = (page: PortfolioPage) => {
    setEntered(false);
    window.history.pushState({ ...window.history.state, observatoryEntry: true }, "", `#${page.id}`);
    syncHash();
  };
  const close = useCallback(() => {
    if (window.history.state?.observatoryEntry) { window.history.back(); }
    else { window.history.replaceState(null, "", window.location.pathname + window.location.search); syncHash(); }
  }, [syncHash]);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape" && active && !entered) close(); };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [active, entered, close]);
  return (
    <main className={`observatory${active ? " is-exploring" : ""}`}>
      <Starfield /><div className="sky-wash" aria-hidden="true" />
      <div className="sky-scene" inert={!!active} style={{ "--zoom-x": origin.x, "--zoom-y": origin.y } as CSSProperties}>
        <header className="masthead"><a className="wordmark" href="#home" onClick={(event) => { event.preventDefault(); select(content.pages[0]); }} aria-label="Sanu Sharma home"><span className="wordmark-symbol" aria-hidden="true">✳</span><span>{content.siteName}</span></a><span className="masthead-note"><span /> {content.status}</span></header>
        <div className="hero"><p className="eyebrow">{content.role}</p><h1>{content.name}<span className="name-period">.</span></h1><p className="hero-description">{content.introduction}</p></div>
        <Constellation onSelect={select} />
        <div className="explore-hint"><span aria-hidden="true">✧</span><p>{content.invitation}</p></div>
        <footer className="sky-footer"><span>{content.footer}</span><span className="footer-coordinate"><span aria-hidden="true">⌖</span> {content.location}</span><span className="compass" aria-hidden="true">N<span>↑</span></span></footer>
      </div>
      {active && entered && <Panel page={active} onClose={close} />}
    </main>
  );
}
