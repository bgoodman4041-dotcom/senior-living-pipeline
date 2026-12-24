"use client";
import { useEffect } from "react";

/* Hides the browser's address popup over menu links (owner's request, Dec 24, 2026). While the mouse rests on a menu, its links hold their
   address aside. It is back the moment a button or key goes down, so clicking, right-clicking, and opening in a new tab all work as usual. */
export default function QuietLinks() {
  useEffect(() => {
    const off = new AbortController();
    const BARS = "body > header, nav, aside", held = new Map<HTMLAnchorElement, string>(); let bar: Element | null = null, timer = 0;
    const show = () => { for (const [a, to] of held) { if (!a.hasAttribute("href")) a.setAttribute("href", to); if (a.dataset.quiet === "tab") a.removeAttribute("tabindex"); if (a.dataset.role) { a.removeAttribute("role"); delete a.dataset.role; } delete a.dataset.quiet; } held.clear(); };
    const hide = () => { if (bar?.isConnected) for (const a of bar.querySelectorAll<HTMLAnchorElement>("a[href]")) { held.set(a, a.getAttribute("href")!); const tab = !a.hasAttribute("tabindex"); if (tab) a.tabIndex = 0; a.dataset.quiet = tab ? "tab" : "on"; a.style.cursor = "pointer"; if (!a.hasAttribute("role")) { a.setAttribute("role", "link"); a.dataset.role = "1"; } a.removeAttribute("href"); } };
    const outer = (el: EventTarget | null) => { let b: Element | null = null; for (let n = el instanceof Element ? el.closest(BARS) : null; n; n = n.parentElement?.closest(BARS) ?? null) b = n; return b && !b.closest("footer") ? b : null; };
    window.addEventListener("pointerover", (e: PointerEvent) => { if (e.pointerType !== "mouse" || e.buttons) return; const b = outer(e.target); if (b !== bar) { show(); bar = b; } hide(); }, { capture: true, signal: off.signal });
    window.addEventListener("pointerdown", () => window.clearTimeout(timer), { capture: true, signal: off.signal }); // never take an address away in the middle of the next press
    window.addEventListener("pointerout", (e: PointerEvent) => { if (!e.relatedTarget) { show(); bar = null; } }, { capture: true, signal: off.signal });
    for (const t of ["pointerdown", "mousedown", "click", "auxclick", "keydown", "contextmenu", "focusin", "popstate", "hashchange", "pagehide", "blur"]) window.addEventListener(t, show, { capture: true, signal: off.signal });
    window.addEventListener("pointerup", (e: PointerEvent) => { if (e.pointerType === "mouse" && e.button === 0) timer = window.setTimeout(hide, 400); }, { capture: true, signal: off.signal });
    return () => { off.abort(); show(); };
  }, []);
  return null;
}
