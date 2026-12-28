"use client";

import { useEffect } from "react";
import { BOARD_NAVIGATE_EVENT, PROFILE_INTERRUPT_EVENT, WORK_SKILL_INTERRUPT_EVENT, boardSurface, readingDestination } from "./board-navigation";

const styles = `
/*
 * Each board keeps its own reading viewport. At either edge the browser
 * passes scrolling to the document.
 */
.work-cv-mounted {
  overflow: hidden !important;
  min-height: 0 !important;
}
.work-cv-mounted > .work-cv-board {
  display: block !important;
  position: relative !important;
  width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
  overflow-y: auto !important;
  overflow-x: hidden !important;
  scroll-behavior: auto !important;
  scrollbar-gutter: stable;
  cursor: auto;
  -webkit-overflow-scrolling: touch;
}
.work-cv-mounted > .work-cv-board a,
.work-cv-mounted > .work-cv-board button { cursor: pointer; }

.life-live-board {
  -webkit-overflow-scrolling: touch;
  scroll-behavior: auto !important;
  scrollbar-gutter: stable;
}


/* Content visibility must never depend on an observer/timeline firing. */
.work-cv-mounted .work-cv-header > *,
.work-cv-mounted .work-company-chit,
.work-cv-mounted .work-evidence-chit,
.work-cv-mounted .work-reveal,
.work-cv-mounted .skill-chip {
  opacity: 1 !important;
  visibility: visible !important;
}

/* Reliable marker stagger without unsupported CSS multiplication. */
.work-cv-mounted .skill-chip { --skill-delay: 0s; }
.work-cv-mounted .skill-chip:nth-child(2) { --skill-delay: .045s; }
.work-cv-mounted .skill-chip:nth-child(3) { --skill-delay: .09s; }
.work-cv-mounted .skill-chip:nth-child(4) { --skill-delay: .135s; }
.work-cv-mounted .skill-chip:nth-child(5) { --skill-delay: .18s; }
.work-cv-mounted .skill-chip:nth-child(6) { --skill-delay: .225s; }
.work-cv-mounted .skill-chip:nth-child(7) { --skill-delay: .27s; }
.work-cv-mounted .skill-chip:nth-child(8) { --skill-delay: .315s; }
.work-cv-mounted .skill-chip:nth-child(9) { --skill-delay: .36s; }
.work-cv-mounted .work-section.is-visible .skill-chip {
  animation: skillChipLand .38s ease-out calc(.2s + var(--skill-delay)) forwards !important;
}
.work-cv-mounted .work-section.is-visible .skill-chip::before {
  animation: skillOutlineDraw .58s cubic-bezier(.2,.75,.2,1) calc(.24s + var(--skill-delay)) forwards !important;
}
.work-cv-mounted .work-section.is-visible .skill-chip::after {
  animation: skillColorIn .52s cubic-bezier(.2,.75,.2,1) calc(.62s + var(--skill-delay)) forwards !important;
}

@media (max-width: 760px) {
  .work-cv-mounted > .work-cv-board { scrollbar-gutter: auto; }
}
@media (prefers-reduced-motion: reduce) {
  .work-cv-mounted .work-section.is-visible .skill-chip,
  .work-cv-mounted .work-section.is-visible .skill-chip::before,
  .work-cv-mounted .work-section.is-visible .skill-chip::after { animation: none !important; }
}
`;


function isInteractiveTarget(target: EventTarget | null) {
  return target instanceof Element && Boolean(
    target.closest("a,button,input,textarea,select,summary,[contenteditable='true']"),
  );
}

export function BoardStoryAutoNavigator() {
  useEffect(() => {
    const story = document.querySelector<HTMLElement>("[data-board-story]");
    const panels = Array.from(story?.querySelectorAll<HTMLElement>("[data-board-panel]") ?? []);
    if (!story || !panels.length) return;
    const root = document.documentElement;
    const activeIndex = () => panels.findIndex((panel) => panel.getAttribute("aria-hidden") === "false");
    const interruptWork = () => {
      if (root.dataset.zoomSection === "work-board") {
        window.dispatchEvent(new Event(WORK_SKILL_INTERRUPT_EVENT));
      }
    };
    const navigate = (index: number) => {
      window.dispatchEvent(new CustomEvent(BOARD_NAVIGATE_EVENT, { detail: { index } }));
    };
    const stops = Array.from(story.querySelectorAll<HTMLElement>("[data-board-stop]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pendingStop: HTMLElement | null = null;
    const clearPendingStop = () => { pendingStop = null; };

    // A nested scroller can retain a wheel or touch sequence at its limit.
    // Start the native camera scroll at that edge, leaving movement within
    // the board (and within editable controls) entirely to the browser.
    const handOff = (event: WheelEvent | TouchEvent, surface: HTMLElement, index: number, direction: number) => {
      const next = index + direction;
      const stop = next < 0 ? document.querySelector<HTMLElement>(".preview-hero") : stops[next];
      if (!stop || !event.cancelable) return;
      if (direction > 0 ? surface.scrollTop + surface.clientHeight < surface.scrollHeight - 1
        : surface.scrollTop > 1) return;
      // Only the boundary delta changes scroll containers. Letting that same
      // delta also scroll the document would cancel the smooth handoff.
      event.preventDefault();
      if (pendingStop === stop) return;
      pendingStop = stop;
      stop.scrollIntoView({ block: next < 0 ? "end" : "start",
        behavior: reducedMotion.matches ? "instant" : "smooth" });
    };
    const readingContext = (target: EventTarget | null) => {
      if (!(target instanceof Element) || target.closest("dialog,textarea,select,[contenteditable=true]") ||
          root.dataset.boardEntered !== "true" || root.dataset.boardNavigating === "true") return null;
      const panel = target.closest<HTMLElement>("[data-board-panel][aria-hidden=false]");
      const index = panel ? panels.indexOf(panel) : -1;
      const surface = index >= 0 ? boardSurface(panels[index]) : null;
      return surface?.contains(target) ? { surface, index } : null;
    };
    const onWheel = (event: WheelEvent) => {
      if (!event.deltaY || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      interruptWork();
      const context = readingContext(event.target);
      if (context) handOff(event, context.surface, context.index, Math.sign(event.deltaY));
    };
    let touch: { x: number; y: number; surface: HTMLElement; index: number; top: boolean; bottom: boolean } | null = null;
    const onTouchStart = (event: TouchEvent) => {
      touch = null;
      const context = readingContext(event.target);
      if (event.touches.length !== 1 || !context) return;
      const { surface } = context;
      touch = { ...context, x: event.touches[0].clientX, y: event.touches[0].clientY,
        top: surface.scrollTop <= 1, bottom: surface.scrollTop + surface.clientHeight >= surface.scrollHeight - 1 };
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!touch || event.touches.length !== 1) { touch = null; return; }
      const delta = touch.y - event.touches[0].clientY;
      if (Math.abs(delta) < 5) return;
      if (Math.abs(delta) > Math.abs(touch.x - event.touches[0].clientX) &&
          (delta > 0 ? touch.bottom : touch.top)) handOff(event, touch.surface, touch.index, Math.sign(delta));
      touch = null;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (document.documentElement.dataset.zoomSection === "work-board" &&
          ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(event.key)) {
        window.dispatchEvent(new Event(WORK_SKILL_INTERRUPT_EVENT));
      }
      const profileActive = document.documentElement.dataset.zoomSection === "profile-board";
      const profileControl = event.target instanceof Element &&
        Boolean(event.target.closest(".profile-chit-toggle,.profile-playback-control"));
      const playbackActivation = event.target instanceof Element &&
        Boolean(event.target.closest(".profile-playback-control")) &&
        ["Enter", " "].includes(event.key);
      if (profileActive && !playbackActivation &&
          ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End", "Enter"].includes(event.key)) {
        window.dispatchEvent(new Event(PROFILE_INTERRUPT_EVENT));
      }
      if (profileActive && (event.key === "Home" || event.key === "End") &&
          (!isInteractiveTarget(event.target) || profileControl)) {
        const surface = boardSurface(panels[0]);
        if (surface) {
          surface.scrollTop = event.key === "Home" ? 0 : surface.scrollHeight;
          if (event.target instanceof Element && event.target.closest(".profile-chit-toggle")) {
            const chits = surface.querySelectorAll<HTMLElement>(".profile-chit-toggle");
            chits[event.key === "Home" ? 0 : chits.length - 1]?.focus({ preventScroll: true });
          }
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }
      }
      if (isInteractiveTarget(event.target) && !(profileActive && profileControl &&
          ["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(event.key))) return;
      const direction = event.key === "ArrowDown" || event.key === "PageDown" ? 1
        : event.key === "ArrowUp" || event.key === "PageUp" ? -1
        : event.key === " " ? event.shiftKey ? -1 : 1 : 0;
      if (!direction || root.dataset.boardEntered !== "true") return;
      const index = activeIndex();
      if (index < 0) return;
      const surface = boardSurface(panels[index]);
      if (surface && (direction > 0 ? surface.scrollTop + surface.clientHeight < surface.scrollHeight - 1
        : surface.scrollTop > 1)) {
        surface.scrollTop = readingDestination(surface, direction);
      } else if (index + direction < panels.length) {
        if (!event.repeat) navigate(index + direction);
      } else return;
      event.preventDefault();
    };

    // Retain grab-to-read for mouse users. Touch and trackpad gestures belong
    // to the browser, including momentum, reversal and scroll chaining.
    let drag: { surface: HTMLElement; id: number; y: number; top: number; index: number } | null = null;
    const onPointerDown = (event: PointerEvent) => {
      interruptWork();
      const index = activeIndex();
      if (event.target instanceof Element && event.target.closest(".academic-profile")) return;
      if (event.pointerType !== "mouse" || event.button || isInteractiveTarget(event.target) ||
          root.dataset.boardEntered !== "true" || index < 0) return;
      const surface = boardSurface(panels[index]);
      if (!surface || surface.classList.contains("work-cv-board") ||
          !(event.target instanceof Element) || !surface.contains(event.target)) return;
      // A press on the native scrollbar must remain a scrollbar drag.
      if (event.clientX >= surface.getBoundingClientRect().left + surface.clientWidth) return;
      drag = { surface, id: event.pointerId, y: event.clientY, top: surface.scrollTop, index };
      surface.setPointerCapture(event.pointerId);
      event.preventDefault();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (drag?.id === event.pointerId) drag.surface.scrollTop = drag.top + drag.y - event.clientY;
    };
    const endDrag = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return;
      const { surface, id, top, y, index } = drag;
      drag = null;
      if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
      const delta = y - event.clientY;
      if (event.type !== "pointerup" || Math.abs(delta) < 48) return;
      if (delta < 0 && top <= 1) navigate(index - 1);
      if (delta > 0 && top >= surface.scrollHeight - surface.clientHeight - 1 &&
          index + 1 < panels.length) navigate(index + 1);
    };
    window.addEventListener("scrollend", clearPendingStop);
    story.addEventListener("wheel", onWheel, { passive: false });
    story.addEventListener("touchstart", onTouchStart, { passive: true });
    story.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    return () => {
      window.removeEventListener("scrollend", clearPendingStop);
      story.removeEventListener("wheel", onWheel);
      story.removeEventListener("touchstart", onTouchStart);
      story.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, []);
  return <style dangerouslySetInnerHTML={{ __html: styles }} />;
}
