import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './index.css';

// Weighted smooth scrolling for mouse wheels only; touch and reduced-motion users keep native scrolling.
if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ lerp: 0.1, anchors: true });
  (window as unknown as { lenis?: Lenis }).lenis = lenis;
  const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

// Hide-then-reveal only applies when the browser can reveal things again.
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' });
  new MutationObserver(() => document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el))).observe(document.body, { childList: true, subtree: true });
  // Safety net: if the observer ever misses, reveal whatever is on screen (on scroll, and after load).
  const sweep = () => document.querySelectorAll('.rv:not(.in)').forEach((el) => el.getBoundingClientRect().top < innerHeight && el.classList.add('in'));
  addEventListener('scroll', sweep, { passive: true });
  setTimeout(sweep, 2500);
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
