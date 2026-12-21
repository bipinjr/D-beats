import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as RKE, type MouseEvent as RME, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import {
  ADDRESS, BATCHES, CLASSES, CREDITS, EVENTS, FOCUS, FOUNDER, GALLERY, IMAGES, LOGO, PHONE_DISPLAY, SOCIAL, STUDIO, TEL, TRIAL_MSG, WHY, WINS, waLink,
} from './data';
import { CountUp, Cursor, Deck, Letters, Magnetic, Pen, Relay, Roll, Spectrum, Tilt, Trace, Words, useTapeSpeed } from './fx';

/* ---------- small pieces ---------- */

/** Five slow equalizer bars: the "beat" in DBeats. */
function Eq({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`eq ${className}`}>{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</span>;
}

/** Stage backdrop: two sweeping flat spotlights and a moving stage floor. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <span className="beam" style={{ left: '2%' }} />
      <span className="beam" style={{ right: '0%', animationDelay: '-9s', animationDirection: 'alternate-reverse' }} />
      <span className="floor" />
      <span className="grain" />
    </div>
  );
}

function Section({ id, title, intro, children, className = '' }: { id: string; title: ReactNode; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28">
        <div className="rv mb-12">
          <h2 id={`${id}-h`} className="text-[2.6rem] md:text-6xl">{typeof title === 'string' ? <Words text={title} /> : title}</h2>
          {intro && <p className="mt-4 max-w-2xl text-lg text-mute">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

const WaIcon = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.1 1.3 15.2.1 12 .1 5.5.1.1 5.4.1 12c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.6c1.7.9 3.7 1.4 5.7 1.4 6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.3z" />
  </svg>
);
const IgIcon = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
);

const btnRed = 'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-red px-6 py-3 font-semibold text-white transition-[background-color,box-shadow,translate,scale] duration-300 hover:shadow-[0_12px_32px_-12px_rgb(232_28_36/.8)] hover:-translate-y-0.5 hover:bg-red-hi active:translate-y-0 active:scale-[.98]';
const btnWhite = 'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3 font-semibold text-black transition-[background-color,translate,scale] duration-300 hover:-translate-y-0.5 hover:bg-white/85 active:translate-y-0 active:scale-[.98]';
const btnLine = 'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-[border-color,background-color,translate,scale] duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/[0.04] active:translate-y-0 active:scale-[.98]';
const link = 'lnk brk inline-flex items-center gap-2 font-semibold text-white underline decoration-white/30 underline-offset-4 transition-[text-decoration-color,opacity] hover:decoration-white';
/** One card style for every boxed block on the page. */
const card = 'rounded-xl border border-line bg-raised';

const ICONS: Record<string, ReactNode> = {
  tv: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M8 21h8M9 2l3 4 3-4" /></>,
  trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0V4z" /><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M10 17h4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  pulse: <path d="M3 12h4l2-5 4 10 2-5h6" />,
};
const Icon = ({ name }: { name: string }) => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICONS[name]}</svg>
);

/** Runs fn on every scroll frame (once per animation frame), and once at start. */
function useScrollFrame(fn: () => void) {
  useEffect(() => {
    let queued = false;
    const tick = () => { queued = false; fn(); };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };
    fn(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [fn]);
}

/* ---------- Theme toggle ---------- */

type Theme = 'dark' | 'light';
const THEME_COLOR = { dark: '#000000', light: '#ffffff' };

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));
  const apply = (t: Theme) => {
    document.documentElement.dataset.theme = t;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[t]);
    try { localStorage.setItem('dbeats-theme', t); } catch { /* private mode: theme just won't persist */ }
    setTheme(t);
  };
  const toggle = (e: RME<HTMLButtonElement>) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduce) return apply(next);
    // Spotlight reveal: the new theme grows in a circle from the button.
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = left + width / 2, y = top + height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => flushSync(() => apply(next))).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  };
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label}
      className="press grid size-11 place-items-center rounded-lg border border-white/20 transition-colors hover:border-white">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {theme === 'dark'
          ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>
          : <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />}
      </svg>
    </button>
  );
}

/* ---------- Nav ---------- */

const NAV = [['Wins', '#wins'], ['Why DBeats', '#why'], ['About', '#about'], ['Classes', '#classes'], ['Gallery', '#gallery'], ['Visit', '#visit']];

function Nav() {
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('');
  const [hover, setHover] = useState('');
  const list = useRef<HTMLUListElement>(null);
  const hop = useRef<HTMLLIElement>(null);
  // Selection hop: one marker springs to the hovered link, or back to the section you're in
  useEffect(() => {
    const ul = list.current, m = hop.current; if (!ul || !m) return;
    const target = ul.querySelector<HTMLAnchorElement>(`a[href="${hover || active}"]`);
    if (!target) { m.style.opacity = '0'; return; }
    const a = target.getBoundingClientRect(), b = ul.getBoundingClientRect();
    m.style.width = `${a.width}px`; m.style.translate = `${a.left - b.left}px 0`; m.style.opacity = hover ? '1' : '.6';
  }, [hover, active]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([, h]) => { const el = document.querySelector(h); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [menu]);
  const bar = useRef<HTMLDivElement>(null);
  const paintBar = useRef(() => { const max = document.documentElement.scrollHeight - innerHeight; bar.current?.style.setProperty('transform', `scaleX(${max > 0 ? scrollY / max : 0})`); }).current;
  useScrollFrame(paintBar);
  useEffect(() => {
    let last = scrollY;
    const on = () => {
      setSolid(scrollY > 20);
      const dy = scrollY - last;
      if (scrollY < 500) setHide(false); else if (Math.abs(dy) > 6) setHide(dy > 0); // ignore tiny jitters
      if (Math.abs(dy) > 6 || scrollY < 500) last = scrollY;
    };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,translate] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${solid || menu ? 'border-b border-line bg-black' : 'border-b border-transparent'}`} style={{ translate: hide && !menu ? '0 -100%' : '0 0' }}>
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a href="#top" className="press flex items-center gap-3" aria-label="DBeats Dance Studio, back to top">
          <img src={LOGO} alt="" width={44} height={44} className="size-11 rounded-full ring-1 ring-white/15" />
          <span className="hidden font-display text-xl uppercase tracking-wide sm:block">DBeats <span className="text-mute">Dance Studio</span></span>
        </a>
        <ul ref={list} onPointerLeave={() => setHover('')} className="relative hidden items-center gap-6 text-[15px] text-mute lg:flex">
          {NAV.map(([l, h]) => <li key={h}><a href={h} onPointerEnter={() => setHover(h)} onFocus={() => setHover(h)} onBlur={() => setHover('')} aria-current={active === h ? 'true' : undefined} className={`block transition-colors duration-300 hover:text-white active:text-white/60 ${active === h ? 'text-white' : ''}`}><Roll text={l} /></a></li>)}
          <li ref={hop} aria-hidden className="hop" />
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Magnetic strength={0.2}><a href="#trial" className={`${btnRed} min-h-11 px-5 py-2 text-[15px]`}><span className="sm:hidden">Book trial</span><span className="hidden sm:inline">Book a trial class</span></a></Magnetic>
          <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="mnav" aria-label={menu ? 'Close menu' : 'Open menu'}
            className="press grid size-11 place-items-center rounded-lg border border-white/20 transition-colors hover:border-white lg:hidden">
            <svg viewBox="0 0 24 24" className="pc size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden><path d="M12 4.5v15M4.5 12h15" /></svg>
          </button>
        </div>
      </nav>
      {menu && (
        <ul id="mnav" className="drop border-t border-line px-4 pb-4 lg:hidden">
          {NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setMenu(false)} className="block py-3.5 text-lg transition-colors hover:text-mute active:text-mute">{l}</a></li>)}
        </ul>
      )}
      <div ref={bar} className="h-px origin-left scale-x-0 bg-white/60" />
    </header>
  );
}

/* ---------- Hero ---------- */

/** A TV lower-third: the three results a parent should see first. */
function Scoreboard() {
  const cells: [ReactNode, string, string][] = [
    ['Runner-up', 'Dance Karnataka Dance, Season 8', 'a'],
    [<><CountUp to={3} /> times</>, 'National winners, 2024 to 2026', 'b'],
    [<><CountUp to={4} /> shows</>, 'DKD, Dhee, Dance Warriors, DJD', 'c'],
  ];
  return (
    <a href="#wins" className="enter press group block border-t border-white/15 pt-5" style={{ animationDelay: '.55s' }}>
      <dl className="grid gap-5 sm:grid-cols-3 sm:gap-6">
        {cells.map(([big, small, k]) => (
          <div key={k}>
            <dt className="whitespace-nowrap font-display text-2xl uppercase leading-none sm:text-3xl">{big}</dt>
            <dd className="mt-2 text-sm text-mute">{small}</dd>
          </div>
        ))}
      </dl>
      <span className="mt-3 inline-block text-sm text-mute underline decoration-white/20 underline-offset-4 transition-colors group-hover:text-white group-hover:decoration-white">Full record</span>
    </a>
  );
}

function Hero() {
  const deck = [
    { ...IMAGES.hero, caption: <><span className="font-semibold">New studio now open</span><span className="text-white/70"> on Kembathalli Main Road</span></> },
    { ...IMAGES.stage, caption: <><span className="font-semibold">On stage</span><span className="text-white/70"> with the DBeats team</span></> },
    { ...IMAGES.celebration, caption: <><span className="font-semibold">Studio celebrations</span><span className="text-white/70"> with students and families</span></> },
  ];
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        <p className="enter flex items-center gap-3 text-base text-mute"><Eq className="text-white/60" />Dance classes in Gottigere, Bengaluru, since {STUDIO.founded}</p>
        {/* Headline sized to the container width so both lines run edge to edge */}
        <div className="[container-type:inline-size]">
          <h1 className="mt-5 text-[18.4cqw] leading-[.84] tracking-[-.005em]">
            <Letters text={STUDIO.tagline[0]} delay={0.15} />
            <span className="block text-mute"><Letters text={STUDIO.tagline[1]} delay={0.55} /></span>
          </h1>
        </div>
        <div className="mt-12 grid items-center gap-12 md:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="enter max-w-md text-lg text-mute" style={{ animationDelay: '.9s' }}>
              <span className="font-semibold text-white"><Pen delay={1.4}>{STUDIO.motto}</Pen></span> Evening classes for kids, teens and adults, taught by {STUDIO.founder}, whose students have reached the finals of Dance Karnataka Dance twice.
            </p>
            <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '1s' }}>
              <Magnetic><a href="#trial" className={`${btnRed} w-full pr-3 sm:w-auto`}>Book a trial class <Relay /></a></Magnetic>
              <Magnetic><a href={TEL} className={`${btnLine} w-full sm:w-auto`}>Call the studio</a></Magnetic>
            </div>
            <div className="mt-12"><Scoreboard /></div>
          </div>
          <div className="enter pb-10" style={{ animationDelay: '.7s' }}><Deck photos={deck} /></div>
        </div>
      </div>
      <div className="enter mt-12" style={{ animationDelay: '1.1s' }}><Spectrum /></div>
    </section>
  );
}

/* ---------- Credits strip ---------- */

function Tape({ dir, className }: { dir: 'l' | 'r'; className: string }) {
  return (
    <div className={`tape overflow-hidden py-4 ${className}`}>
      <div className={`marquee flex w-max ${dir === 'r' ? 'reverse' : ''}`}>
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center" aria-hidden={dir === 'r' || k === 1}>
            {[...CREDITS, 'Think Dance – Think DBeats'].map((c) => (
              <li key={c} className="flex items-center gap-6 px-3 font-display text-2xl uppercase tracking-wide md:text-3xl">{c}<span aria-hidden className="size-1.5 rounded-full bg-current opacity-40" /></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Two credit tapes crossing like stage tape on a dance floor; scrolling speeds them up. */
function Marquee() {
  useTapeSpeed();
  return (
    <div className="relative overflow-hidden py-10 md:py-14">
      <Tape dir="r" className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[3deg] border-y border-white/15 text-white/40" />
      <Tape dir="l" className="relative -mx-[5%] -rotate-[2deg] bg-white text-black shadow-[0_20px_40px_-20px_rgb(0_0_0/.8)]" />
    </div>
  );
}

/* ---------- Wins ---------- */

function Wins() {
  const [top, ...rest] = WINS;
  return (
    <Section id="wins" title="TV and stage wins" intro="Every credit here comes from the studio’s own record. This is what your child’s teacher has already done.">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        {/* The headline result, under its own spotlight */}
        <Tilt className="rv rounded-xl"><article className={`${card} relative overflow-hidden`}>
          <img src={IMAGES.tvSet.src} alt={IMAGES.tvSet.alt} loading="lazy" className="aspect-[3/2] w-full object-cover object-top" />
          <div className="p-6 md:p-8">
            <p className="flex items-center gap-3"><span className="onair"><i />On air</span><span className="text-mute">{top.show}, {top.detail}</span></p>
            <h3 className="mt-3 font-display text-6xl uppercase md:text-8xl">{top.result}</h3>
            <p className="mt-3 max-w-md text-mute">DBeats dancers finished second in Season 8, one season after reaching the Season 7 finals.</p>
          </div>
        </article></Tilt>

        {/* The rest, as a broadcast credits roll */}
        <ul className="rv stagger divide-y divide-line self-start border-y border-line">
          {rest.map((w) => (
            <li key={w.show + w.detail} className="flex items-center justify-between gap-4 px-2 py-5 transition-colors hover:bg-white/[0.04]">
              <div>
                <h3 className="font-display text-3xl uppercase md:text-4xl">{w.short}</h3>
                <p className="mt-1 text-[15px] text-mute">{w.short === w.show ? w.detail : `${w.show}, ${w.detail}`}</p>
              </div>
              <span className="text-right font-semibold">{w.result}</span>
            </li>
          ))}
        </ul>
      </div>

      <figure className={`rv ${card} mt-6 grid items-center gap-6 overflow-hidden md:grid-cols-[1.3fr_1fr]`}>
        <img src={IMAGES.stage.src} alt={IMAGES.stage.alt} loading="lazy" className="aspect-[3/2] w-full object-cover" />
        <figcaption className="px-6 pb-6 md:p-8 md:pl-0">
          <h3 className="text-2xl">Same moves, class to stage</h3>
          <p className="mt-3 text-mute">The choreography students learn on weekday evenings is what the team takes on stage and on TV.</p>
          <a href={SOCIAL.studio} target="_blank" rel="noopener" className={`${link} mt-5`}><IgIcon className="size-5" /> Watch performances</a>
        </figcaption>
      </figure>
    </Section>
  );
}

/* ---------- Why parents choose DBeats ---------- */

function Why() {
  return (
    <Section id="why" title="Why DBeats" intro="Four reasons, each one you can check for yourself on a trial evening." className="bg-raised/50">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
        <figure className="rv md:sticky md:top-24 md:self-start">
          <img src={IMAGES.legends.src} alt={IMAGES.legends.alt} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover object-top" />
          <figcaption className="mt-3 text-sm text-mute">Little Legends, the kids’ championship DBeats hosts at its own studio.</figcaption>
        </figure>
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {WHY.map((w) => (
              <li key={w.title} className="rv group grid grid-cols-[auto_1fr] gap-5 py-7">
                <span className="pt-1 text-mute transition-colors group-hover:text-white"><Icon name={w.icon} /></span>
                <div>
                  <h3 className="text-2xl md:text-3xl">{w.title}</h3>
                  <p className="mt-3 max-w-xl text-mute">{w.line}</p>
                </div>
              </li>
            ))}
          </ul>
          <h3 className="rv mt-12 text-xl text-mute">What your child learns</h3>
          <dl className="rv stagger mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {FOCUS.map((f) => (
              <div key={f.title}>
                <dt className="flex items-center gap-3 text-lg font-semibold"><span aria-hidden className="sq" />{f.title}</dt>
                <dd className="mt-1 text-[15px] text-mute">{f.line}</dd>
              </div>
            ))}
          </dl>
          <a href="#trial" className={`${btnRed} rv mt-12 pr-3`}>Book a trial class <Relay /></a>
        </div>
      </div>
    </Section>
  );
}

/* ---------- About + Founder ---------- */

function About() {
  return (
    <Section id="about" title={`Since ${STUDIO.founded}`}
      intro={<>{STUDIO.founder} started DBeats in {STUDIO.founded} on one line: <span className="text-white">“{STUDIO.motto}”</span></>}>
      <article id="founder" className="rv grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14" aria-labelledby="founder-h">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative overflow-hidden rounded-xl">
            <img src={IMAGES.founder.src} alt={IMAGES.founder.alt} loading="lazy" className="aspect-[4/5] w-full object-cover object-[70%_center]" />
          </div>
        </div>
        <div>
          <h3 id="founder-h" className="font-display text-5xl uppercase md:text-6xl">{STUDIO.founder}</h3>
          <p className="mt-2 font-semibold">{FOUNDER.title}</p>
          <p className="mt-4 max-w-xl text-lg text-mute">{FOUNDER.bio}</p>
          <a href={SOCIAL.founder} target="_blank" rel="noopener" className={`${link} mt-6`}><IgIcon className="size-5" /> {SOCIAL.founderHandle}</a>
        </div>
      </article>

      <div className="mt-12 grid items-center gap-8 md:grid-cols-2">
        <figure className="rv stack relative mx-auto w-[88%] py-6">
          <img src={IMAGES.celebration.src} alt="" loading="lazy" className="back absolute inset-x-0 top-6 aspect-[3/2] w-full rounded-lg border-4 border-white object-cover shadow-[0_20px_40px_-20px_rgb(0_0_0/.6)]" />
          <img src={IMAGES.opening.src} alt={IMAGES.opening.alt} loading="lazy" className="front relative aspect-[3/2] w-full rounded-lg border-4 border-white object-cover shadow-[0_24px_50px_-20px_rgb(0_0_0/.7)]" />
        </figure>
        <div className="rv">
          <h3 className="text-3xl">A bigger home in Gottigere</h3>
          <p className="mt-4 text-mute">In July 2026 DBeats moved into a new studio on Kembathalli Main Road, opposite the Anjaneya Temple. It opened with a ribbon cutting and the whole kids’ batch there to celebrate.</p>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Events ---------- */

function Events() {
  return (
    <Section id="events" title="This season" intro="What the DBeats team did this season, from their Instagram." className="bg-raised/50">
      <div className="grid gap-6 md:grid-cols-2">
        {EVENTS.map((e, i) => (
          <article key={e.title} className={`rv group ${card} relative overflow-hidden`} style={{ transitionDelay: `${i * 90}ms` }}>
            <Trace />
            <div className="aspect-[3/2] overflow-hidden">
              <img src={e.img.src} alt={e.img.alt} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <div className="p-6 md:p-8">
              <p className="text-sm text-mute">{e.kind}</p>
              <h3 className="mt-2 text-3xl">{e.title}</h3>
              <dl className="stub mt-5 grid gap-2 pt-4 text-[15px]">
                {e.facts.map(([k, v]) => <div key={k} className="grid grid-cols-[5rem_1fr] gap-4"><dt className="text-mute">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
              </dl>
              <p className="mt-4 text-mute">{e.text}</p>
              <a href={e.href} target="_blank" rel="noopener" className={`${link} mt-5`}><IgIcon className="size-5" /> Watch the reel</a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Classes ---------- */

function Classes({ pick }: { pick: (c: string) => void }) {
  return (
    <Section id="classes" title="Evening batches" intro="Dance and Zumba after school and work hours. Fees are shared on WhatsApp.">
      <figure className={`rv ${card} mb-6 p-6 md:p-8`}>
        <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-lg font-semibold">One evening at DBeats</span>
          <span className="text-sm text-mute">Zumba runs inside the dance batch, so a parent and child can come together.</span>
        </figcaption>
        <div className="mt-6 grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-3 text-sm">
          {CLASSES.map((c) => (
            <div key={c.name} className="contents">
              <span className="self-center font-semibold">{c.name}</span>
              <div className="relative h-9 rounded-md bg-white/[0.04]">
                <span className={`bar absolute inset-y-0 grid place-items-center rounded-md text-[13px] font-semibold ${c.name === 'Dance' ? 'bg-white text-black' : 'stripes border border-white/40'}`}
                  style={{ left: `${(c.from / 120) * 100}%`, width: `${((c.to - c.from) / 120) * 100}%` }}>{c.time}</span>
              </div>
            </div>
          ))}
          <span />
          <div className="flex justify-between text-xs text-mute" aria-hidden>{['7:00', '7:30', '8:00', '8:30', '9:00'].map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </figure>
      <div className="grid gap-5 md:grid-cols-2">
        {CLASSES.map((c, i) => (
          <article key={c.name} className={`rv group ${card} relative p-6 md:p-8`} style={{ transitionDelay: `${i * 90}ms` }}>
            <Trace />
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-display text-5xl uppercase">{c.name}</h3>
              <p className="flex items-center gap-2 font-display text-2xl"><Eq className="text-white/50" />{c.time}</p>
            </div>
            <dl className="mt-6 grid gap-3 border-t border-line pt-5 text-[15px]">
              {[['Days', c.days], ['For', c.who], ['Style', c.what]].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[5rem_1fr] gap-4"><dt className="text-mute">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <a href="#trial" onClick={() => pick(c.name)} className={`${btnLine} mt-6 w-full`}>Book {c.name.toLowerCase()} trial</a>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Gallery ---------- */

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open !== null) { if (!dlg.current?.open) dlg.current?.showModal(); } else dlg.current?.close();
    document.documentElement.style.overflow = open !== null ? 'hidden' : '';
    const lenis = (window as unknown as { lenis?: { stop(): void; start(): void } }).lenis;
    if (open !== null) lenis?.stop(); else lenis?.start();
  }, [open]);
  const step = (d: number) => setOpen((o) => (o === null ? o : (o + d + GALLERY.length) % GALLERY.length));
  const onKey = (e: RKE) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
  return (
    <Section id="gallery" title="Floor and stage" intro="Photos from the studio’s Instagram. Tap a photo to enlarge it." className="bg-raised/50">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {GALLERY.map((g, i) => {
          const cls = 'rv tile group relative block aspect-square w-full overflow-hidden rounded-xl';
          const inner = (
            <>
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 translate-y-full bg-black/80 p-3 text-left text-[13px] leading-snug text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">{g.alt}</span>
              {g.reel && <span className="absolute inset-0 grid place-items-center bg-black/30"><span className="grid size-14 place-items-center rounded-full bg-white"><svg viewBox="0 0 24 24" className="ml-1 size-6 fill-black" aria-hidden><path d="M8 5v14l11-7z" /></svg></span></span>}
            </>
          );
          return (
            <li key={g.src} style={{ ['--d' as string]: `${(i % 3) * 80}ms` }}>
              {g.reel
                ? <a href={g.reel} target="_blank" rel="noopener" className={cls} aria-label={`Watch on Instagram: ${g.alt}`}>{inner}</a>
                : <button onClick={() => setOpen(i)} className={cls} aria-label={`Enlarge photo: ${g.alt}`}>{inner}</button>}
            </li>
          );
        })}
      </ul>
      <dialog ref={dlg} onClose={() => setOpen(null)} onKeyDown={onKey} onClick={(e) => e.target === e.currentTarget && setOpen(null)} aria-label="Photo viewer" className="m-auto max-h-[92vh] max-w-[94vw] bg-transparent p-0 text-white backdrop:bg-black/90">
        {open !== null && (
          <figure key={open} className="pop">
            <img src={GALLERY[open].src} alt={GALLERY[open].alt} className="max-h-[78vh] rounded-lg object-contain" />
            <figcaption className="mt-3 flex items-center justify-between gap-4">
              <span className="text-sm text-white/80">{GALLERY[open].alt} <span className="text-white/50">({open + 1} of {GALLERY.length})</span></span>
              <span className="flex shrink-0 gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="press grid size-11 place-items-center rounded-lg border border-white/30 hover:border-white"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 6l-6 6 6 6" /></svg></button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="press grid size-11 place-items-center rounded-lg border border-white/30 hover:border-white"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 6l6 6-6 6" /></svg></button>
                <button type="button" onClick={() => setOpen(null)} className="press rounded-lg bg-white px-4 text-sm font-semibold text-black">Close</button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
      <a href={SOCIAL.studio} target="_blank" rel="noopener" className={`${btnLine} mt-8`}><IgIcon className="size-5" /> More on Instagram</a>
    </Section>
  );
}

/* ---------- Book a trial class ---------- */

type F = { student: string; age: string; parent: string; phone: string; cls: string; batch: string; note: string };

export function validate(f: F) {
  const e: Partial<Record<keyof F, string>> = {};
  const age = Number(f.age);
  if (!f.student.trim()) e.student = 'Enter the student’s name.';
  if (!f.age || !Number.isInteger(age) || age < 3 || age > 80) e.age = 'Enter an age between 3 and 80.';
  if (age < 18 && !f.parent.trim()) e.parent = 'Enter a parent’s name for students under 18.';
  if (!/^(\+?91)?[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a 10-digit mobile number.';
  if (!f.cls) e.cls = 'Choose a class.';
  return e;
}

export function buildMessage(f: F) {
  const lines = [
    `Student: ${f.student.trim()}`,
    `Age: ${f.age}`,
    f.parent.trim() && `Parent: ${f.parent.trim()}`,
    `Phone: ${f.phone.trim()}`,
    `Class: ${f.cls}`,
    f.batch && `Preferred batch: ${f.batch}`,
    f.note.trim() && `Note: ${f.note.trim()}`,
  ].filter(Boolean);
  return `${TRIAL_MSG}\n\n${lines.join('\n')}`;
}

const input = 'w-full rounded-xl border border-line bg-black px-4 py-3 text-base text-white outline-none transition-colors focus:border-white aria-[invalid=true]:border-red-hi';

function Trial({ cls, setCls }: { cls: string; setCls: (c: string) => void }) {
  const [f, setF] = useState<F>({ student: '', age: '', parent: '', phone: '', cls: '', batch: '', note: '' });
  const [errs, setErrs] = useState<ReturnType<typeof validate>>({});
  const [sent, setSent] = useState(false);
  useEffect(() => { if (cls) setF((p) => ({ ...p, cls })); }, [cls]);
  const set = (k: keyof F) => (e: { target: { value: string } }) => { setF((p) => ({ ...p, [k]: e.target.value })); setErrs((p) => ({ ...p, [k]: undefined })); setSent(false); if (k === 'cls') setCls(e.target.value); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = validate(f); setErrs(v);
    const first = Object.keys(v)[0];
    if (first) return document.getElementById(`f-${first}`)?.focus();
    window.open(waLink(buildMessage(f)), '_blank', 'noopener');
    setSent(true);
  };
  const Err = ({ k }: { k: keyof F }) => errs[k] ? <p id={`e-${k}`} role="alert" className="mt-1.5 text-sm text-red-hi">{errs[k]}</p> : null;
  const a = (k: keyof F) => ({ id: `f-${k}`, 'aria-invalid': !!errs[k], 'aria-describedby': errs[k] ? `e-${k}` : undefined, className: input });
  const L = ({ k, children }: { k: keyof F; children: ReactNode }) => <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-semibold">{children}</label>;

  return (
    <Section id="trial" title="Book a trial class" intro="Fill this in and WhatsApp opens with your details ready. Press send and the studio replies with a time.">
      <form onSubmit={submit} noValidate className={`rv ${card} grid gap-5 p-6 md:grid-cols-2 md:p-8`}>
        <div><L k="student">Student name</L><input {...a('student')} value={f.student} onChange={set('student')} autoComplete="name" /><Err k="student" /></div>
        <div><L k="age">Age</L><input {...a('age')} value={f.age} onChange={set('age')} type="number" inputMode="numeric" min={3} max={80} /><Err k="age" /></div>
        <div><L k="parent">Parent name {Number(f.age) >= 18 && <span className="font-normal text-mute">(optional)</span>}</L><input {...a('parent')} value={f.parent} onChange={set('parent')} /><Err k="parent" /></div>
        <div><L k="phone">Mobile / WhatsApp</L><input {...a('phone')} value={f.phone} onChange={set('phone')} type="tel" inputMode="tel" autoComplete="tel" /><Err k="phone" /></div>
        <div>
          <L k="cls">Class</L>
          <select {...a('cls')} value={f.cls} onChange={set('cls')}>
            <option value="" disabled>Choose a class</option>
            {CLASSES.map((c) => <option key={c.name} value={c.name}>{c.name}, {c.time}</option>)}
            <option value="Not sure yet">Not sure yet, please suggest</option>
          </select>
          <Err k="cls" />
        </div>
        <div>
          <L k="batch">Preferred batch <span className="font-normal text-mute">(optional)</span></L>
          <select {...a('batch')} value={f.batch} onChange={set('batch')}>
            <option value="">Any</option>
            {BATCHES.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="md:col-span-2"><L k="note">Anything we should know? <span className="font-normal text-mute">(optional)</span></L><textarea {...a('note')} rows={3} value={f.note} onChange={set('note')} className={`${input} resize-none`} /></div>
        <div className="md:col-span-2">
          <button data-sent={sent} className={`${btnRed} sendbtn w-full text-lg`}>
            <span className="lbl">
              <span><WaIcon className="size-5" /> Send on WhatsApp</span>
              <span aria-hidden><svg viewBox="0 0 24 24" className="tick size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path pathLength={1} d="M5 12.5l4.5 4.5L19 7.5" /></svg> Opened in WhatsApp</span>
            </span>
          </button>
          {sent && <p role="status" className="mt-3 text-sm text-mute">WhatsApp opened with your details. Press send there and the studio will reply.</p>}
        </div>
      </form>
    </Section>
  );
}

/* ---------- Visit ---------- */

function Visit() {
  return (
    <Section id="visit" title="Visit the studio" className="bg-raised/50">
      <div className="grid gap-6 md:grid-cols-2">
        <div className={`rv ${card} p-6 md:p-8`}>
          <h3 className="text-2xl">Address</h3>
          <p className="mt-3 text-lg">{ADDRESS.line}</p>
          <ul className="mt-4 space-y-2">
            {ADDRESS.landmarks.map((l) => <li key={l} className="flex items-center gap-3 text-mute"><span className="size-2 rounded-full bg-white/60" aria-hidden />{l}</li>)}
          </ul>
          <h3 className="mt-8 text-2xl">Class timings</h3>
          <ul className="mt-3 space-y-1 text-mute">
            {CLASSES.map((c) => <li key={c.name}><span className="font-semibold text-white">{c.name}</span>, {c.time}, {c.days}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={ADDRESS.directions} target="_blank" rel="noopener" className={`${btnWhite} pr-3`}>Get directions <span className="text-black"><Relay /></span></a>
            <a href={TEL} className={btnLine}>Call {PHONE_DISPLAY}</a>
            <a href={waLink(TRIAL_MSG)} target="_blank" rel="noopener" className={`${btnLine} border-wa/60 hover:border-wa`}><WaIcon className="size-5 text-wa" /> WhatsApp</a>
          </div>
        </div>
        <iframe title="Map of DBeats Dance Studio, Gottigere" src={ADDRESS.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="rv h-96 w-full rounded-xl border border-line md:h-full md:min-h-[28rem] map" />
      </div>
    </Section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-16 md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3 md:px-8">
        <div>
          <img src={LOGO} alt="DBeats Dance Studio logo" width={72} height={72} className="size-18 rounded-full ring-1 ring-white/15" />
          <p className="mt-4 font-display text-3xl uppercase">Think Dance – Think DBeats.</p>
          <p className="mt-2 text-mute">{STUDIO.motto}</p>
        </div>
        <div>
          <p className="font-semibold">Studio</p>
          <p className="mt-2 text-mute">{ADDRESS.line}</p>
          <a href={TEL} className="brk mt-2 inline-block text-mute hover:text-white">{PHONE_DISPLAY}</a>
        </div>
        <div>
          <p className="font-semibold">Instagram</p>
          <a href={SOCIAL.studio} target="_blank" rel="noopener" className="mt-2 flex items-center gap-2 text-mute hover:text-white"><IgIcon className="size-4" /> {SOCIAL.studioHandle}</a>
          <a href={SOCIAL.founder} target="_blank" rel="noopener" className="mt-2 flex items-center gap-2 text-mute hover:text-white"><IgIcon className="size-4" /> {SOCIAL.founderHandle} (founder)</a>
        </div>
      </div>
      <svg aria-hidden viewBox="0 0 1000 205" className="mx-auto mt-14 block w-full max-w-6xl px-4 text-white/[0.07] md:px-8"><text x="0" y="200" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="currentColor" style={{ font: '400 262px Anton, Impact, sans-serif' }}>DBEATS</text></svg>
      <p className="mx-auto max-w-6xl border-t border-line px-4 pt-6 text-sm text-mute md:px-8">© {new Date().getFullYear()} DBeats Dance Studio. Demo preview prepared by Bipin.</p>
    </footer>
  );
}

/** Phone-only WhatsApp button. It steps aside while the trial form is on screen or a field has the keyboard open, so it never covers what you type. */
function FloatingWa() {
  const [away, setAway] = useState(false);
  useEffect(() => {
    let formOnScreen = false, typing = false;
    const sync = () => setAway(formOnScreen || typing);
    const form = document.getElementById('trial');
    const io = new IntersectionObserver(([e]) => { formOnScreen = e.isIntersecting; sync(); });
    if (form) io.observe(form);
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches('input, select, textarea');
    const focusIn = (e: FocusEvent) => { if (isField(e.target)) { typing = true; sync(); } };
    const focusOut = (e: FocusEvent) => { if (isField(e.target)) { typing = false; sync(); } };
    addEventListener('focusin', focusIn); addEventListener('focusout', focusOut);
    return () => { io.disconnect(); removeEventListener('focusin', focusIn); removeEventListener('focusout', focusOut); };
  }, []);
  return (
    <a href={waLink(TRIAL_MSG)} target="_blank" rel="noopener" aria-label="Chat with DBeats on WhatsApp" aria-hidden={away || undefined} tabIndex={away ? -1 : undefined}
      className={`press fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-wa px-5 py-3.5 font-semibold text-black shadow-[0_10px_30px_-10px_rgb(37_211_102/0.6)] transition-[translate,opacity,scale] duration-300 ease-out md:hidden ${away ? 'pointer-events-none translate-y-24 opacity-0' : ''}`}>
      <WaIcon className="size-5" /> WhatsApp
    </a>
  );
}

export default function App() {
  const [cls, setCls] = useState('');
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      <Backdrop />
      <Cursor />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <Wins />
        <Why />
        <About />
        <Events />
        <Classes pick={setCls} />
        <Gallery />
        <Trial cls={cls} setCls={setCls} />
        <Visit />
      </main>
      <Footer />
      <FloatingWa />
    </>
  );
}
