"use client";
import { useEffect } from "react";

/* Never shows the browser's address popup (owner's requests, Dec 24, 2026). While the mouse rests on a menu, its links hold their address
   aside; anywhere else, the link under the mouse does. A click, a key, or a right-click puts it back for as long as it is needed: a plain
   click and a key are over before the browser draws again, so links open, copy, and open in a new tab as usual. The held address stays
   readable in data-quiet. */
export default function QuietLinks() {
  useEffect(() => {
    const off = new AbortController();
    const BARS = "body > header, nav, aside", held = new Map<HTMLAnchorElement, [to: string, tab: boolean, role: boolean]>(); let bar: Element | null = null, timer = 0;
    const show = () => { clearTimeout(timer); for (const [a, [to, tab, role]] of held) { if (!a.hasAttribute("href")) a.setAttribute("href", to); if (tab) a.removeAttribute("tabindex"); if (role) a.removeAttribute("role"); delete a.dataset.quiet; } held.clear(); };
    const hide = () => { if (bar?.isConnected) for (const a of bar.matches("a[href]") ? [bar as HTMLAnchorElement] : bar.querySelectorAll<HTMLAnchorElement>("a[href]")) { const to = a.getAttribute("href")!, tab = !a.hasAttribute("tabindex"), role = !a.hasAttribute("role"); held.set(a, [to, tab, role]); if (tab) a.setAttribute("tabindex", "0"); if (role) a.setAttribute("role", "link"); a.dataset.quiet = to; a.removeAttribute("href"); } };
    const soon = () => { show(); timer = window.setTimeout(hide, 0); };
    const under = (el: EventTarget | null): Element | null => { if (!(el instanceof Element)) return null; let b: Element | null = null; for (let n = el.closest(BARS); n; n = n.parentElement?.closest(BARS) ?? null) b = n; return b && !b.closest("footer") ? b : el.closest("a"); };
    const rest = (el: EventTarget | null) => { const b = under(el); if (b !== bar) { show(); bar = b; } hide(); };
    const plain = (e: MouseEvent) => e.button === 0 && !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey);
    const on = <K extends keyof WindowEventMap>(t: K, f: (e: WindowEventMap[K]) => void) => window.addEventListener(t, f, { capture: true, signal: off.signal });
    on("pointerover", (e: PointerEvent) => { if (e.pointerType === "mouse" && !e.buttons) rest(e.target); });
    on("pointermove", (e: PointerEvent) => { if (e.pointerType === "mouse" && !e.buttons && !held.size) rest(e.target); }); // after a right-click menu closes
    on("pointerout", (e: PointerEvent) => { if (!e.relatedTarget) { show(); bar = null; } });
    on("pointerdown", (e: PointerEvent) => { if (e.pointerType !== "mouse" || !plain(e)) show(); });
    on("pointerup", (e: PointerEvent) => { if (e.pointerType === "mouse" && e.button === 0) { soon(); bar = under(e.target); } });
    on("selectstart", (e: Event) => { const n = e.target as Node | null; if ((n instanceof Element ? n : n?.parentElement)?.closest("a[data-quiet]")) e.preventDefault(); }); // dragging a link never selects words
    on("contextmenu", show); on("pagehide", show);
    on("keydown", (e: KeyboardEvent) => { if (e.key === "Enter") show(); else soon(); }); // Enter opens a link on the key's own next step in some browsers
    for (const t of ["keyup", "click", "auxclick", "popstate", "hashchange"] as const) on(t, soon);
    rest([...document.querySelectorAll("a:hover")].pop() ?? null); // the page opened under a resting mouse
    return () => { off.abort(); show(); };
  }, []);
  return null;
}
