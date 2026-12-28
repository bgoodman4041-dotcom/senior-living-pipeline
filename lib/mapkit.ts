// Shared MapLibre plumbing for the three maps (pipeline overview, site map, 3D massing).

/** Keeps routine tile and data-source failures out of the console (a slow or blocked tile server is not a page error:
 *  the rest of the map still draws). Without a listener MapLibre prints every such failure with console.error. */
export function quietMapErrors(map: { on: (type: "error", fn: (e: any) => void) => unknown }) {
  map.on("error", (e: any) => {
    const msg = String(e?.error?.message || e?.error || "");
    if (e?.tile || e?.sourceId || e?.source || /tile|fetch|network|ajax|abort|status|load/i.test(msg)) return;
    console.warn(`Map: ${msg || "error"}`);
  });
}

/** A map that scrolls under a resting mouse must not catch the wheel, stop the page and zoom. The wheel zooms the map
 *  only once the visitor has moved or pressed the pointer on it since the page last scrolled. */
export function keepPageScroll(map: { getContainer: () => HTMLElement; on: (type: "remove", fn: () => void) => unknown }) {
  const box = map.getContainer();
  const off = new AbortController();
  const opt = { signal: off.signal, passive: true, capture: true };
  let armed = true, scrolledAt = 0, x: number | null = null, y = 0;
  window.addEventListener("scroll", (e) => { if (e.target === document) { armed = false; scrolledAt = performance.now(); } }, opt);
  window.addEventListener("pointermove", (e) => {
    const moved = x !== null && (e.screenX !== x || e.screenY !== y); // browsers also send moves when only the page moved
    x = e.screenX; y = e.screenY;
    if (moved && performance.now() - scrolledAt > 300 && box.contains(e.target as Node)) armed = true;
  }, opt);
  box.addEventListener("pointerdown", () => { armed = true; }, opt);
  box.addEventListener("wheel", (e) => { if (!armed) e.stopPropagation(); }, opt);
  map.on("remove", () => off.abort());
}

/** Static Esri image of an area, shown when the browser can't draw the interactive map (WebGL off or blocked). */
export function staticMapUrl(lat: number, lon: number, spanLon: number, w: number, h: number, layer: "World_Imagery" | "World_Street_Map" = "World_Imagery") {
  const dLon = spanLon / 2;
  const dLat = (dLon * Math.cos((lat * Math.PI) / 180) * h) / w;
  const bbox = [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map((v) => v.toFixed(6)).join(",");
  return `https://server.arcgisonline.com/ArcGIS/rest/services/${layer}/MapServer/export?bbox=${bbox}&bboxSR=4326&imageSR=3857&size=${w},${h}&format=jpg&f=image`;
}

/** A map card near the edge would be cut off, because MapLibre does not move the map for it: slide the map just enough. */
export function keepInView(map: { getContainer: () => HTMLElement; panBy: (by: [number, number], o: { duration: number }) => unknown }, popup: { getElement: () => HTMLElement | undefined }) {
  const q = popup.getElement()?.getBoundingClientRect(), r = map.getContainer().getBoundingClientRect(), pad = 8;
  if (!q) return;
  const over = (lo: number, hi: number) => (lo < pad ? lo - pad : hi < pad ? pad - hi : 0);
  const dx = over(q.left - r.left, r.right - q.right), dy = over(q.top - r.top, r.bottom - q.bottom);
  if (dx || dy) map.panBy([dx, dy], { duration: 250 });
}
