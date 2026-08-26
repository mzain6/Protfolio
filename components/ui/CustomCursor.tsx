"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Don't run on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ringEl = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ringEl || !label) return;

    let rafId: number;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
    };

    const animateRing = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      ringEl.style.left = `${ring.current.x}px`;
      ringEl.style.top = `${ring.current.y}px`;
      label.style.left = `${ring.current.x}px`;
      label.style.top = `${ring.current.y + 24}px`;
      rafId = requestAnimationFrame(animateRing);
    };

    const onEnterHover = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      const cursorLabel = target.dataset.cursor || "";
      document.body.classList.add("cursor-hover");
      if (cursorLabel) {
        document.body.classList.add("cursor-project");
        label.textContent = cursorLabel;
      }
    };

    const onLeaveHover = () => {
      document.body.classList.remove("cursor-hover", "cursor-project");
      label.textContent = "";
    };

    window.addEventListener("mousemove", onMove);
    rafId = requestAnimationFrame(animateRing);

    // Attach to interactive elements
    const interactiveEls = document.querySelectorAll<HTMLElement>("a, button, [data-cursor]");
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", onEnterHover);
      el.addEventListener("mouseleave", onLeaveHover);
    });

    // MutationObserver to pick up dynamically added elements
    const observer = new MutationObserver(() => {
      const els = document.querySelectorAll<HTMLElement>("a, button, [data-cursor]");
      els.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterHover);
        el.removeEventListener("mouseleave", onLeaveHover);
        el.addEventListener("mouseenter", onEnterHover);
        el.addEventListener("mouseleave", onLeaveHover);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={labelRef} className="cursor-label mono" aria-hidden="true" />
    </>
  );
}
