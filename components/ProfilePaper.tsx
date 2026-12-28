"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

export function ProfilePaper({ children }: { children: ReactNode }) {
  const paper = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sheet = paper.current;
    if (!sheet || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("inked");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -5% 0px" });
    sheet.querySelectorAll("header, aside, article, .academic-history ol > li, .academic-photos figure")
      .forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <div ref={paper} className="academic-profile" onClick={event => {
    if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>(".academic-index a, a[href='#profile-top']");
    const host = paper.current?.closest<HTMLElement>(".profile-live-mounted");
    const section = link && document.getElementById(link.hash.slice(1));
    if (!host || !section) return;
    // Keep the board URL stable as readers move around the nested sheet.
    event.preventDefault();
    const top = section.id === "profile-top" ? 0 :
      host.scrollTop + section.getBoundingClientRect().top - host.getBoundingClientRect().top - parseFloat(getComputedStyle(host).scrollPaddingTop);
    host.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    section.focus({ preventScroll: true });
  }}>{children}</div>;
}

export function ProfilePhoto({ src, caption, alt }: { src: string; caption: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <figure>
      <button type="button" aria-label={`Enlarge photo · ${caption}`} onClick={() => dialog.current?.showModal()}>
        <Image src={src} alt={alt} width={320} height={205} sizes="(max-width: 740px) 30vw, 240px" />
        <span aria-hidden="true">↗</span>
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
    <dialog className="profile-photo-view" ref={dialog} aria-label={caption}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <Image src={src} alt={alt} width={1100} height={800} sizes="90vw" />
      <form method="dialog"><span>{caption}</span><button>Close ×</button></form>
    </dialog>
  </>;
}
