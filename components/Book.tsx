"use client";

/*
  The page-turning engine.
  Wide screens: pages are bound two to a leaf (front = right page, back = left
  page of the next spread) and leaves rotate about the spine.
  Narrow screens: one page per leaf.
  Clicking the right half of the open book turns forward; the left half turns back.
*/

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Sprite from "./Sprite";
import { PAGES, ANCHORS, pageOf, type PageDef } from "@/lib/pages";
import { cv } from "@/lib/content";
import { asset } from "@/lib/asset";

type Mode = "spread" | "single";
type Turning = Record<number, "fwd" | "back">;

const N = PAGES.length;
const STAGGER = 95;
const NAV_H = 64;

/* One side of a leaf. Memoised so a page's content only re-renders when it becomes live or not. */
const Face = memo(function Face({ pageIdx, side, live }: { pageIdx: number | null; side: "front" | "back"; live: boolean }) {
  const p = pageIdx === null ? null : PAGES[pageIdx];
  const cls = ["face", side, live ? "is-live" : "", p ? `t-${p.type}` : "t-paper blank", !p || p.type === "paper" ? "paper" : ""].join(" ");
  return (
    <div className={cls} aria-hidden={!live}>
      {p && <div className="page-raw">{p.render({ folio: pageIdx!, pageOf })}</div>}
      <div className="shade" />
      {side === "front" && <div className="curl" />}
    </div>
  );
});

type LeafProps = {
  front: number | null; back: number | null;
  flipped: boolean; turning: "fwd" | "back" | undefined; z: number;
  frontLive: boolean; backLive: boolean; near: boolean; hidden: boolean;
};

/* A leaf only re-renders when its own state changes, so turning one page never re-renders the book. */
const Leaf = memo(function Leaf({ front, back, flipped, turning, z, frontLive, backLive, near, hidden }: LeafProps) {
  const cls = ["leaf", flipped ? "is-flipped" : "", turning ? `is-turning turn-${turning}` : "", near ? "is-near" : ""].join(" ");
  // Leaves far from the open spread are not drawn at all: on phones, keeping every page
  // in 3D at once exhausts graphics memory and Safari reloads the tab.
  return (
    <div className={cls} style={{ zIndex: z, display: hidden ? "none" : undefined }}>
      <Face pageIdx={front} side="front" live={frontLive} />
      <Face pageIdx={back} side="back" live={backLive} />
    </div>
  );
});

/** The turn duration from the CSS variable --flip-ms, in milliseconds.
 *  Accepts both "1150ms" and "1.15s" — production CSS minifiers rewrite one into the other. */
function flipMs() {
  if (typeof window === "undefined") return 1150;
  const v = getComputedStyle(document.documentElement).getPropertyValue("--flip-ms").trim();
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return 1150;
  return /ms$/i.test(v) ? n : /s$/i.test(v) ? n * 1000 : n;
}

export default function Book() {
  const [mode, setMode] = useState<Mode>("spread");
  const [flipped, setFlipped] = useState(0);              // leaves turned (logical target)
  const [leafState, setLeafState] = useState<boolean[]>(() => Array(N / 2).fill(false));
  const [turning, setTurning] = useState<Turning>({});
  const [noAnim, setNoAnim] = useState(false);
  const [span, setSpan] = useState<[number, number] | null>(null);   // leaves in motion
  const spanTimer = useRef<number | undefined>(undefined);
  const [ready, setReady] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; cap: string; doc?: boolean } | null>(null);
  const openCv = useCallback(() => setLightbox({ src: asset(cv.src), alt: "Felicia Valerin's CV", cap: cv.caption, doc: true }), []);

  const bookRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const flippedRef = useRef(0);
  flippedRef.current = flipped;

  // ---- leaves for the current mode ----
  const leaves = useMemo(() => {
    const out: { front: number | null; back: number | null }[] = [];
    if (mode === "spread") for (let i = 0; i < N; i += 2) out.push({ front: i, back: i + 1 });
    else for (let i = 0; i < N; i++) out.push({ front: i, back: null });
    return out;
  }, [mode]);
  const L = leaves.length;
  const maxFlip = mode === "spread" ? L : L - 1;

  const flipForPage = useCallback((p: number) => (mode === "spread" ? Math.ceil(p / 2) : p), [mode]);
  const visiblePages = useCallback(
    (f: number) => (mode === "single" ? [f] : [2 * f - 1, 2 * f].filter((p) => p >= 0 && p < N)),
    [mode],
  );

  // ---- turning ----
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const turnTo = useCallback((target: number, animate = true) => {
    const from = flippedRef.current;
    target = Math.max(0, Math.min(maxFlip, target));
    if (target === from) return;
    const forward = target > from;
    const seq: number[] = [];
    if (forward) for (let i = from; i < target; i++) seq.push(i);
    else for (let i = from - 1; i >= target; i--) seq.push(i);
    setFlipped(target);
    flippedRef.current = target;

    if (!animate) {
      clearTimers();
      setNoAnim(true);
      setTurning({});
      setLeafState(Array.from({ length: L }, (_, i) => i < target));
      requestAnimationFrame(() => requestAnimationFrame(() => setNoAnim(false)));
      return;
    }
    const ms = flipMs();
    const stagger = Math.min(STAGGER, 700 / seq.length);
    setSpan((sp) => {
      const lo = Math.min(from, target), hi = Math.max(from, target);
      return sp ? [Math.min(sp[0], lo), Math.max(sp[1], hi)] : [lo, hi];
    });
    spanTimer.current = window.setTimeout(() => setSpan(null), (seq.length - 1) * stagger + ms + 120);
    seq.forEach((i, k) => {
      const t = window.setTimeout(() => {
        setTurning((tg) => ({ ...tg, [i]: forward ? "fwd" : "back" }));
        setLeafState((s) => { const c = s.slice(); c[i] = forward; return c; });
        const done = window.setTimeout(() => {
          setTurning((tg) => { const c = { ...tg }; delete c[i]; return c; });
        }, ms + 40);
        timers.current.push(done);
      }, k * stagger);
      timers.current.push(t);
    });
  }, [L, maxFlip]);

  const next = useCallback(() => turnTo(flippedRef.current + 1), [turnTo]);
  const prev = useCallback(() => turnTo(flippedRef.current - 1), [turnTo]);
  const goToPage = useCallback((p: number, animate = true) => turnTo(flipForPage(p), animate), [turnTo, flipForPage]);
  const goToAnchor = useCallback((a: string, animate = true) => { if (a in ANCHORS) goToPage(ANCHORS[a], animate); }, [goToPage]);

  // ---- layout & scaling ----
  useEffect(() => {
    const layout = () => {
      // measure the real space above the nav bar (it grows by the iPhone home-bar inset)
      const desk = document.querySelector<HTMLElement>(".desk");
      const vw = window.innerWidth, vh = desk ? desk.clientHeight : window.innerHeight - NAV_H;
      // one page at a time on phones and portrait screens, and on short landscape phones
      const single = vw < 820 || vw / vh < 0.95 || vh < 520;
      let pw: number, ph: number, scale: number;
      if (single) {
        pw = 430;
        // the page takes the shape of the screen, so it fills it edge to edge
        ph = Math.round(Math.min(1000, Math.max(560, (pw * (vh - 20)) / (vw - 20))));
        scale = Math.min((vw - 20) / pw, (vh - 20) / ph);
      } else {
        pw = 540; ph = 760;
        scale = Math.min((vw - 80) / (pw * 2 + 30), (vh - 36) / ph);
      }
      const root = document.documentElement;
      root.style.setProperty("--page-w", `${pw}px`);
      root.style.setProperty("--page-h", `${ph}px`);
      stageRef.current?.style.setProperty("--scale", scale.toFixed(4));
      const newMode: Mode = single ? "single" : "spread";
      setMode((old) => {
        if (old === newMode) return old;
        // keep the reader on the same page across modes
        const f = flippedRef.current;
        const page = old === "single" ? f : Math.max(0, 2 * f - (f > 0 ? 1 : 0));
        const nf = newMode === "spread" ? Math.ceil(page / 2) : page;
        const len = newMode === "spread" ? N / 2 : N;
        clearTimers();
        setTurning({});
        setFlipped(nf); flippedRef.current = nf;
        setLeafState(Array.from({ length: len }, (_, i) => i < nf));
        return newMode;
      });
    };
    layout();
    window.addEventListener("resize", layout);
    return () => window.removeEventListener("resize", layout);
  }, []);

  // ---- open at the page named in the URL ----
  useEffect(() => {
    const read = (animate: boolean) => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (!h) return;
      if (/^p\d+$/.test(h)) goToPage(+h.slice(1), animate);
      else goToAnchor(h, animate);
    };
    if (!ready) { read(false); const t = setTimeout(() => setReady(true), 350); return () => clearTimeout(t); }
    const onHash = () => read(true);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [ready, goToAnchor, goToPage]);

  // ---- keep the URL in step with the open spread ----
  useEffect(() => {
    if (!ready) return;
    const vis = visiblePages(flipped);
    const a = vis.map((p) => PAGES[p].anchor).find((x) => x && x !== "cover");
    const hash = flipped === 0 ? "" : "#" + (a || "p" + vis[vis.length - 1]);
    if (location.hash !== hash) history.replaceState(null, "", hash || location.pathname + location.search);
  }, [flipped, ready, visiblePages]);

  // ---- keyboard, swipe, trackpad ----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox) { if (e.key === "Escape") setLightbox(null); return; }
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
      else if (e.key === "Home") turnTo(0);
      else if (e.key === "End") turnTo(maxFlip);
    };
    let sx = 0, sy = 0, st = 0, wheelLock = 0;
    const ts = (e: TouchEvent) => { const t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); };
    const te = (e: TouchEvent) => {
      const t = e.changedTouches[0]; const dx = t.clientX - sx, dy = t.clientY - sy;
      if (Date.now() - st < 700 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) (dx < 0 ? next : prev)();
    };
    const wh = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < 30 || Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
      const now = Date.now(); if (now < wheelLock) return; wheelLock = now + 900;
      (e.deltaX > 0 ? next : prev)();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", ts, { passive: true });
    window.addEventListener("touchend", te, { passive: true });
    window.addEventListener("wheel", wh, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", ts);
      window.removeEventListener("touchend", te);
      window.removeEventListener("wheel", wh);
    };
  }, [lightbox, next, prev, turnTo, maxFlip]);

  // ---- clicks: links first, then which side of the spine was clicked ----
  const onStageClick = (e: React.MouseEvent) => {
    const el = e.target as HTMLElement;
    const goto = el.closest<HTMLElement>("[data-goto]");
    if (goto) { e.preventDefault(); goToAnchor(goto.dataset.goto!); return; }
    if (el.closest("[data-cv]")) { e.preventDefault(); openCv(); return; }
    const fig = el.closest<HTMLElement>("figure.plate");
    if (fig) {
      const img = fig.querySelector("img")!;
      setLightbox({ src: img.src, alt: img.alt, cap: fig.querySelector("figcaption")?.textContent ?? "" });
      return;
    }
    if (el.closest("a, button, input")) return;
    const book = bookRef.current; if (!book) return;
    const r = book.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    const f = flippedRef.current;
    if (mode === "spread") {
      if (f === 0) return next();          // closed: open it
      if (f === maxFlip) return prev();    // back cover showing: turn back
    }
    const spine = r.left + r.width / 2;
    if (e.clientX >= spine) next(); else prev();
  };

  // ---- labels ----
  const vis = visiblePages(flipped);
  let where: string;
  if (flipped === 0) where = "The cover — click to open";
  else if (mode === "spread" && flipped === maxFlip) where = "The back cover";
  else {
    const papers = vis.filter((p) => PAGES[p].type === "paper");
    const last: PageDef = PAGES[(papers.length ? papers : vis)[(papers.length ? papers : vis).length - 1]];
    where = last.label + (papers.length ? ` · p. ${papers.join("–")}` : "");
  }

  const bookClass = [
    "book",
    flipped === 0 ? "is-closed" : "",
    mode === "spread" && flipped === maxFlip ? "is-ended" : "",
    flipped > 0 && !(mode === "spread" && flipped === maxFlip) ? "is-open" : "",
    noAnim ? "no-anim" : "",
  ].join(" ");

  return (
    <>
      <Sprite />
      <div className={`veil ${ready ? "gone" : ""}`} aria-hidden>
        <svg width="200" height="44"><use href="#fl-sprig" width="100%" height="100%" /></svg>
      </div>

      <main className={`desk ${mode}`} onClick={onStageClick}>
        <div className="stage" ref={stageRef}>
          <div className={bookClass} ref={bookRef}>
            <div className="book-shadow" />
            <div className="block left" />
            <div className="block right" />
            {leaves.map((lf, i) => {
              const isFlipped = !!leafState[i];
              const z = turning[i]
                ? 1000 + (turning[i] === "fwd" ? i : L - i)
                : isFlipped ? i + 1 : L - i;
              return (
                <Leaf
                  key={`${mode}-${i}`}
                  front={lf.front}
                  back={lf.back}
                  flipped={isFlipped}
                  turning={turning[i]}
                  z={z}
                  frontLive={i === flipped}
                  backLive={mode === "spread" && i === flipped - 1}
                  near={Math.abs(i - flipped) <= 1 || !!turning[i]}
                  hidden={!turning[i] && (span ? i < span[0] - 2 || i > span[1] + 2 : Math.abs(i - flipped) > 2)}
                />
              );
            })}
          </div>
        </div>
      </main>

      <nav className={`nav ${mode}`} aria-label="Book navigation">
        <button className="arrow" onClick={prev} disabled={flipped === 0} aria-label="Previous page">&larr;</button>
        <button onClick={() => goToAnchor("contents")}>Contents</button>
        <span className="where">{where}</span>
        <button onClick={openCv}>CV</button>
        <button onClick={() => turnTo(0)} disabled={flipped === 0}>Close</button>
        <button className="arrow" onClick={next} disabled={flipped === maxFlip} aria-label="Next page">&rarr;</button>
      </nav>

      {lightbox && (
        <div className={`lightbox ${lightbox.doc ? "doc" : ""}`} role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <button className="close" onClick={() => setLightbox(null)}>Close ×</button>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lightbox.src} alt={lightbox.alt} />
            <figcaption>{lightbox.cap}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
