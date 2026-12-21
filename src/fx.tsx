import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';

/* DBeats motion kit. No animation library: CSS for the motion, a little JS to drive it.
   Everything here stands still for people who ask for reduced motion. */

export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => matchMedia('(pointer: fine)').matches;

/** Headline letters drop in one after another, like hits on a beat. */
export function Letters({ text, delay = 0 }: { text: string; delay?: number }) {
  let n = 0;
  return (
    <span className="chars block" aria-label={text}>
      {text.split(' ').map((word, wi) => (
        <Fragment key={wi}>
          {wi > 0 && ' '}
          <span aria-hidden className="inline-block whitespace-nowrap">
            {[...word].map((ch, ci) => <span key={ci} className="ch"><span style={{ animationDelay: `${delay + n++ * 0.035}s` }}>{ch}</span></span>)}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

/** Words rise from behind a mask when their block scrolls in (driven by the .rv observer). */
export function Words({ text }: { text: string }) {
  return (
    <span aria-label={text}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>{i > 0 && ' '}<span aria-hidden className="w"><span style={{ transitionDelay: `${0.08 + i * 0.06}s` }}>{w}</span></span></Fragment>
      ))}
    </span>
  );
}

/** Shows the real number; counts up to it once it scrolls into view. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current; if (!el || still()) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now(), dur = 1400;
      const step = (t: number) => { const p = Math.min(1, (t - t0) / dur); setV(Math.round(to * (1 - Math.pow(2, -10 * p)))); if (p < 1) requestAnimationFrame(step); };
      setV(0); setTimeout(() => requestAnimationFrame(step), 900);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v}</span>;
}

/** A row of equalizer bars that plays like music under the hero. */
export function Spectrum({ bars = 72 }: { bars?: number }) {
  const [seed] = useState(() => Array.from({ length: bars }, (_, i) => ({
    d: 0.7 + Math.random() * 0.9,
    o: -Math.random() * 2,
    h: 0.25 + Math.abs(Math.sin(i / 5)) * 0.75,
  })));
  return (
    <div aria-hidden className="spectrum">
      {seed.map((s, i) => <i key={i} style={{ animationDuration: `${s.d}s`, animationDelay: `${s.o}s`, ['--h' as string]: s.h }} />)}
    </div>
  );
}

/** Leans toward the mouse and springs back (desktop only). */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || still()) return;
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
  };
  return <span ref={ref} className="magnet inline-flex" onPointerMove={move} onPointerLeave={() => { ref.current!.style.transform = ''; }}>{children}</span>;
}

/** Tilts in 3D toward the mouse, with a soft light where the pointer is (desktop only). */
export function Tilt({ children, className = '', max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || still()) return;
    const el = ref.current!, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg)`;
    el.style.setProperty('--lx', `${x * 100}%`); el.style.setProperty('--ly', `${y * 100}%`);
  };
  return <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={() => { ref.current!.style.transform = ''; }}>{children}</div>;
}

/** A stack of photos that shuffles on its own every few seconds; tap to shuffle. */
export function Deck({ photos }: { photos: { src: string; alt: string; caption: ReactNode }[] }) {
  const [top, setTop] = useState(0);
  const [hold, setHold] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const next = () => setTop((t) => (t + 1) % photos.length);
  useEffect(() => {
    if (hold || still()) return;
    let seen = true;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting)); io.observe(ref.current!);
    const id = setInterval(() => seen && document.visibilityState === 'visible' && next(), 3600);
    return () => { clearInterval(id); io.disconnect(); };
  }, [hold]);
  return (
    <div ref={ref} className="deck relative mx-auto aspect-[4/5] w-full max-w-[26rem]" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      {photos.map((p, i) => {
        const pos = (i - top + photos.length) % photos.length;
        return (
          <button key={p.src} type="button" onClick={next} tabIndex={pos === 0 ? 0 : -1} aria-hidden={pos !== 0}
            aria-label={pos === 0 ? 'Show the next photo' : undefined} data-pos={pos}
            className="card press absolute inset-0 overflow-hidden rounded-xl bg-raised text-left" style={{ zIndex: photos.length - pos }}>
            <img src={p.src} alt={pos === 0 ? p.alt : ''} fetchPriority={i === 0 ? 'high' : undefined} loading={i === 0 ? undefined : 'lazy'} className="h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-black/75 px-5 py-4 text-sm text-white">{p.caption}</span>
          </button>
        );
      })}
      <div aria-hidden className="absolute -bottom-8 left-0 right-0 flex justify-center gap-2">
        {photos.map((p, i) => <span key={p.src} className={`h-1 rounded-full transition-all duration-500 ${i === top ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`} />)}
      </div>
    </div>
  );
}

/** Cursor ring: a dot plus a lagging ring. The ring opens around links and buttons; on photos the dot grows into "View". */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!fine() || still()) return;
    const el = ref.current!, rg = ring.current!; el.style.display = rg.style.display = 'block';
    let x = -100, y = -100, rx = -100, ry = -100, tx = -100, ty = -100, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      const t = e.target as HTMLElement;
      el.dataset.mode = rg.dataset.mode = t.closest('#gallery li, .deck') ? 'view' : t.closest('a,button,select,input,textarea,label') ? 'link' : '';
    };
    const loop = () => {
      x += (tx - x) * 0.35; y += (ty - y) * 0.35; rx += (tx - rx) * 0.16; ry += (ty - ry) * 0.16;
      el.style.translate = `${x}px ${y}px`; rg.style.translate = `${rx}px ${ry}px`; raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', move); loop();
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  return <><div ref={ring} aria-hidden className="cursor-ring" /><div ref={ref} aria-hidden className="cursor"><span>View</span></div></>;
}

/* ---------- Named micro-interactions (ask for them by name) ---------- */

const ARROW = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 17L17 7M9 7h8v8" /></svg>;

/** Arrow relay: on hover the arrow flies out top-right and a fresh one slides in from bottom-left. */
export function Relay() {
  return <span aria-hidden className="relay">{ARROW}{ARROW}</span>;
}

/** Letter roll: each letter rolls up and is replaced by itself from below, one after another. */
export function Roll({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="roll">
        {[...text].map((c, i) => <span key={i} data-c={c === ' ' ? '\u00a0' : c} style={{ ['--i' as string]: i }}>{c === ' ' ? '\u00a0' : c}</span>)}
      </span>
    </>
  );
}

/** Tracing line: an outline draws itself around the card on hover. Put inside a relative, rounded card. */
export function Trace() {
  return <svg aria-hidden className="trace"><rect rx="12" ry="12" pathLength={1} /></svg>;
}

/** Pen underline: a hand-drawn line writes itself under a phrase. */
export function Pen({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="pen">
      {children}
      <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none"><path pathLength={1} style={{ animationDelay: `${delay}s` }} d="M3 9.5C42 4.5 88 11 136 6.5S228 3.5 297 7.5" /></svg>
    </span>
  );
}

/** Scroll speed nudges the credit tapes faster, then they settle back. */
export function useTapeSpeed() {
  useEffect(() => {
    if (still()) return;
    let last = scrollY, v = 0, raf = 0;
    const loop = () => {
      const d = Math.abs(scrollY - last); last = scrollY;
      v += (Math.min(d, 80) / 10 - v) * 0.1;
      document.querySelectorAll<HTMLElement>('.tape .marquee').forEach((m) => m.getAnimations().forEach((a) => (a.playbackRate = 1 + v)));
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);
}
