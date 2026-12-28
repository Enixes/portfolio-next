"use client";

import { useEffect, useRef, useState } from "react";
import { cv } from "@/data/cv";
import { BreezeController } from "./BreezeController";
import { FurinChime } from "@/components/FurinChime";

const destinations = [
  { label: "Board", href: "#top", id: "top" },
  { label: "Profile", href: "#profile-board", id: "profile-board" },
  { label: "Systems", href: "#work-board", id: "work-board" },
  { label: "Field Notes", href: "#blog-board", id: "blog-board" },
  { label: "Life", href: "#life-board", id: "life-board" },
  { label: "Contact", href: "#contact-board", id: "contact-board" },
] as const;

function ResumeFieldFile() {
  return (
    <nav className="resume-file" aria-label="Résumé and academic CV">
      <span className="resume-paper" aria-hidden="true" />
      <svg className="resume-wind" viewBox="0 0 220 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-12 32 C30 8 60 54 123 28 S192 30 232 8" />
        <path d="M-12 40 C32 16 66 54 133 32 S194 36 232 17" />
      </svg>
      <a href={cv.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="View Asu Singh’s résumé on Google Drive">
        Résumé <span aria-hidden="true">↗</span>
      </a>
      <a href="/profile">Academic CV</a>
    </nav>
  );
}

type StandaloneBoard = "profile-board" | "blog-board";

export function FloatingNavigation({ standalone }: { standalone?: StandaloneBoard }) {
  const [active, setActive] = useState<string>(standalone ?? "top");
  const destination = (href: string) => {
    if (!standalone) return href;
    if (href === "#blog-board" && standalone === "blog-board") return "/field-notes";
    if (href === "#profile-board" && standalone === "profile-board") return "#profile-top";
    return "/" + href;
  };
  const [open, setOpen] = useState(false);
  const [marker, setMarker] = useState({ x: 0, width: 0 });
  const linksRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (standalone) return;
    const root = document.documentElement;
    const update = () => setActive(root.dataset.boardEntered === "true" && root.dataset.zoomSection
      ? root.dataset.zoomSection : "top");
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["data-board-entered", "data-zoom-section"] });
    return () => observer.disconnect();
  }, [standalone]);

  useEffect(() => {
    const track = linksRef.current;
    const link = track?.querySelector<HTMLAnchorElement>(`a[data-destination="${active}"]`);
    if (!track || !link) return;
    const measure = () => setMarker({ x: link.offsetLeft, width: link.offsetWidth });
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(track);
    return () => resize.disconnect();
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: MouseEvent) => {
      if (!shellRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const activeLabel = destinations.find((item) => item.id === active)?.label ?? "Board";

  return (
    <header className="preview-header floating-header" data-standalone={standalone} aria-label="Primary navigation">
      <BreezeController />
      <div className="floating-dock" ref={shellRef}>
        <a className="preview-brand dock-brand" href={destination("#top")} aria-label="Asu Singh, home">
          <span aria-hidden="true" /> ASU <span className="dock-brand-slash">/</span> SYSTEMS
        </a>
        <nav className="dock-links" aria-label="Boards" ref={linksRef}>
          <span className="dock-marker" style={{ transform: `translateX(${marker.x}px) rotate(-2deg)`, width: marker.width }} aria-hidden="true">
            <svg key={active} viewBox="0 0 100 12" preserveAspectRatio="none">
              <path pathLength="1" d="M2 9 C18 5 31 10 48 7 S78 9 98 3" />
            </svg>
          </span>
          {destinations.map((item) => (
            <a key={item.id} href={destination(item.href)} data-destination={item.id} className={active === item.id ? "is-active" : undefined}
              aria-current={active === item.id ? "location" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="dock-resume-anchor">
          <div className="dock-mobile-controls">
            <button ref={triggerRef} className="dock-map-trigger" type="button" aria-expanded={open} aria-controls="dock-paper-map"
              onClick={() => setOpen((value) => !value)}>
              <span className="dock-map-glyph" aria-hidden="true">✳</span>
              <span>Map <small>/ {activeLabel}</small></span>
              <span aria-hidden="true">{open ? "−" : "+"}</span>
            </button>
          </div>
          {!standalone && <div className="dock-journey" hidden={active !== "profile-board"} />}
          <ResumeFieldFile />
          <FurinChime />
        </div>
        <nav id="dock-paper-map" className="dock-paper-map" aria-label="Board map" hidden={!open}>
          <p>Choose a corner of the board</p>
          {destinations.map((item, index) => (
            <a key={item.id} href={destination(item.href)} className={active === item.id ? "is-active" : undefined}
              aria-current={active === item.id ? "location" : undefined} onClick={() => setOpen(false)}>
              <small>{String(index).padStart(2, "0")}</small><span>{item.label}</span><span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
