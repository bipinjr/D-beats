import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as RKE, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ADDRESS, BATCHES, CLASSES, CREDITS, EVENTS, FOCUS, FOUNDER, GALLERY, IMAGES, LOGO, PHONE_DISPLAY, SOCIAL, STUDIO, TEL, TRIAL_MSG, WHY, WINS, waLink,
} from './data';

/* ---------- small pieces ---------- */

/** Five slow equalizer bars: the "beat" in DBeats. */
function Eq({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`eq ${className}`}>{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</span>;
}

/** Stage backdrop: two sweeping white spotlights, a light pool and a moving stage floor. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <span className="pool" style={{ left: '-15%', top: '-15%' }} />
      <span className="beam" style={{ left: '2%' }} />
      <span className="beam" style={{ right: '0%', animationDelay: '-9s', animationDirection: 'alternate-reverse' }} />
      <span className="floor" />
    </div>
  );
}

function Section({ id, title, intro, children, className = '' }: { id: string; title: ReactNode; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28">
        <span aria-hidden className="rv rule mb-10 block h-px bg-white/20 md:mb-14" />
        <div className="rv mb-10 md:mb-14">
          <h2 id={`${id}-h`} className="text-[2.6rem] md:text-6xl">{title}</h2>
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
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
);

const btnRed = 'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-red px-6 py-3 font-semibold text-white transition-colors hover:bg-red-hi active:scale-[.98]';
const btnWhite = 'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-white/85 active:scale-[.98]';
const btnLine = 'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:border-white active:scale-[.98]';
const link = 'inline-flex items-center gap-2 font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white';

/* ---------- Nav ---------- */

const NAV = [['Wins', '#wins'], ['Why DBeats', '#why'], ['About', '#about'], ['Classes', '#classes'], ['Gallery', '#gallery'], ['Visit', '#visit']];

function Nav() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([, h]) => { const el = document.querySelector(h); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  useEffect(() => {
    const on = () => setSolid(scrollY > 20);
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || menu ? 'border-b border-line bg-black' : ''}`}>
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="DBeats Dance Studio, back to top">
          <img src={LOGO} alt="" width={44} height={44} className="size-11 rounded-full ring-1 ring-white/15" />
          <span className="hidden font-display text-xl uppercase tracking-wide sm:block">DBeats <span className="text-mute">Dance Studio</span></span>
        </a>
        <ul className="hidden items-center gap-6 text-[15px] text-mute lg:flex">
          {NAV.map(([l, h]) => <li key={h}><a href={h} aria-current={active === h ? 'true' : undefined} className={`transition-colors hover:text-white ${active === h ? 'text-white' : ''}`}>{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#trial" className={`${btnRed} min-h-11 px-5 py-2 text-[15px]`}><span className="sm:hidden">Book trial</span><span className="hidden sm:inline">Book a trial class</span></a>
          <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="mnav" aria-label={menu ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-lg border border-white/20 transition-colors hover:border-white lg:hidden">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>{menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </nav>
      {menu && (
        <ul id="mnav" className="drop border-t border-line px-4 pb-4 lg:hidden">
          {NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setMenu(false)} className="block border-b border-line py-3.5 text-lg transition-colors hover:text-mute">{l}</a></li>)}
        </ul>
      )}
      <motion.div className="h-px origin-left bg-white/60" style={{ scaleX: progress }} />
    </header>
  );
}

/* ---------- Hero ---------- */

/** A TV lower-third: the three results a parent should see first. */
function Scoreboard() {
  const cells = [
    ['Runner-up', 'Dance Karnataka Dance, Season 8'],
    ['3 times', 'National winners, 2024 to 2026'],
    ['4 shows', 'DKD, Dhee, Dance Warriors, DJD'],
  ];
  return (
    <a href="#wins" className="enter group mt-10 block border-t border-white/15" style={{ animationDelay: '.55s' }} aria-label="See the full DBeats record">
      <dl className="grid sm:grid-cols-3 sm:divide-x sm:divide-white/15">
        {cells.map(([big, small]) => (
          <div key={big} className="flex items-baseline justify-between gap-4 border-b border-white/15 py-3 sm:block sm:border-b-0 sm:py-5 sm:pl-5 sm:first:pl-0">
            <dt className="font-display text-2xl uppercase leading-none sm:text-3xl">{big}</dt>
            <dd className="text-right text-sm text-mute sm:mt-2 sm:text-left">{small}</dd>
          </div>
        ))}
      </dl>
      <span className="mt-3 inline-block text-sm text-mute underline decoration-white/20 underline-offset-4 transition-colors group-hover:text-white group-hover:decoration-white">See the full record</span>
    </a>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  return (
    <section id="top" ref={ref} className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-[1.15fr_1fr] md:px-8">
        <div>
          <p className="enter text-base text-mute">Dance classes in Gottigere, Bengaluru, since {STUDIO.founded}</p>
          <h1 className="enter mt-4 text-[3.6rem] sm:text-7xl md:text-[4.1rem] lg:text-[6rem]" style={{ animationDelay: '.1s' }}>
            {STUDIO.tagline[0]}<br /><span className="text-mute">{STUDIO.tagline[1]}</span>
          </h1>
          <p className="enter mt-6 max-w-lg text-lg text-mute" style={{ animationDelay: '.25s' }}>
            <span className="font-semibold text-white">{STUDIO.motto}</span> Evening classes for kids, teens and adults, taught by {STUDIO.founder}, whose students have reached the finals of Dance Karnataka Dance twice.
          </p>
          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '.4s' }}>
            <a href="#trial" className={btnRed}><WaIcon className="size-5" /> Book a trial class</a>
            <a href={TEL} className={btnLine}>Call the studio</a>
          </div>
          <Scoreboard />
        </div>
        <div className="enter relative mx-auto w-full max-w-md md:max-w-none" style={{ animationDelay: '.3s' }}>
          <motion.figure style={{ y }} className="relative overflow-hidden rounded-lg">
            <img src={IMAGES.hero.src} alt={IMAGES.hero.alt} fetchPriority="high" className="aspect-[4/4.4] w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 pt-16 text-sm">
              <span className="font-semibold">New studio now open</span><span className="text-white/70"> on Kembathalli Main Road</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

/* ---------- Credits strip ---------- */

function Marquee() {
  return (
    <div className="marquee-wrap overflow-hidden border-y border-white/12 py-5" aria-label="Show credits">
      <div className="marquee flex w-max">
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {[...CREDITS, 'Think Dance – Think DBeats'].map((c) => (
              <li key={c} className="flex items-center gap-6 px-3 font-display text-2xl uppercase tracking-wide md:text-3xl">{c}<span aria-hidden className="text-sm text-white/30">✦</span></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/* ---------- Wins ---------- */

function Wins() {
  const [top, ...rest] = WINS;
  return (
    <Section id="wins" title="Our dancers on TV and national stages" intro="Every credit here comes from the studio’s own record. This is what your child’s teacher has already done.">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        {/* The headline result, under its own spotlight */}
        <article className="rv spot relative overflow-hidden rounded-xl border border-white/15">
          <img src={IMAGES.tvSet.src} alt={IMAGES.tvSet.alt} loading="lazy" className="aspect-[4/3] w-full object-cover object-top opacity-90" />
          <div className="p-6 md:p-8">
            <p className="flex items-center gap-3"><span className="onair"><i />On air</span><span className="text-mute">{top.show}, {top.detail}</span></p>
            <h3 className="mt-3 font-display text-6xl uppercase md:text-8xl">{top.result}</h3>
            <p className="mt-3 max-w-md text-mute">DBeats dancers finished second in Season 8, one season after reaching the Season 7 finals.</p>
          </div>
        </article>

        {/* The rest, as a broadcast credits roll */}
        <ul className="rv divide-y divide-line self-start border-y border-line">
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

      <figure className="rv mt-6 grid items-center gap-6 overflow-hidden rounded-xl border border-white/15 md:grid-cols-[1.3fr_1fr]">
        <img src={IMAGES.stage.src} alt={IMAGES.stage.alt} loading="lazy" className="aspect-video w-full object-cover" />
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
    <Section id="why" title="Why parents choose DBeats" intro="Four reasons, each one you can check for yourself on a trial evening." className="bg-raised/50">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
        <figure className="rv md:sticky md:top-24 md:self-start">
          <img src={IMAGES.legends.src} alt={IMAGES.legends.alt} loading="lazy" className="aspect-[4/5] w-full rounded-xl border border-white/15 object-cover object-top" />
          <figcaption className="mt-3 text-sm text-mute">Little Legends, the kids’ championship DBeats hosts at its own studio.</figcaption>
        </figure>
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {WHY.map((w) => (
              <li key={w.title} className="rv border-l-2 border-transparent py-7 pl-4 transition-colors hover:border-white">
                <h3 className="text-2xl md:text-3xl">{w.title}</h3>
                <p className="mt-3 max-w-xl text-mute">{w.line}</p>
              </li>
            ))}
          </ul>
          <h3 className="rv mt-14 text-xl text-mute">What your child learns</h3>
          <dl className="rv mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {FOCUS.map((f) => (
              <div key={f.title} className="border-l-2 border-white/25 pl-4">
                <dt className="text-lg font-semibold">{f.title}</dt>
                <dd className="mt-1 text-[15px] text-mute">{f.line}</dd>
              </div>
            ))}
          </dl>
          <a href="#trial" className={`${btnRed} rv mt-10`}><WaIcon className="size-5" /> Book a trial class</a>
        </div>
      </div>
    </Section>
  );
}

/* ---------- About + Founder ---------- */

function About() {
  return (
    <Section id="about" title={`Founded in ${STUDIO.founded} by ${STUDIO.founder}`}
      intro={<>A Bengaluru dance studio built on one line: <span className="text-white">“{STUDIO.motto}”</span></>}>
      <article id="founder" className="rv grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14" aria-labelledby="founder-h">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative overflow-hidden rounded-lg">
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

      <div className="mt-20 grid items-center gap-8 md:grid-cols-2">
        <figure className="rv overflow-hidden rounded-xl border border-white/15">
          <img src={IMAGES.opening.src} alt={IMAGES.opening.alt} loading="lazy" className="aspect-[3/2] w-full object-cover" />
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
    <Section id="events" title="Championships and journeys" intro="What the DBeats team did this season, from their Instagram." className="bg-raised/50">
      <div className="grid gap-6 md:grid-cols-2">
        {EVENTS.map((e, i) => (
          <article key={e.title} className="rv group overflow-hidden rounded-xl border border-line bg-black transition-colors hover:border-white/40" style={{ transitionDelay: `${i * 90}ms` }}>
            <div className="aspect-[4/3] overflow-hidden">
              <img src={e.img.src} alt={e.img.alt} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <div className="p-6 md:p-8">
              <p className="text-sm text-mute">{e.kind}</p>
              <h3 className="mt-2 text-3xl">{e.title}</h3>
              <dl className="stub mt-5 grid gap-2 pt-4 text-[15px]">
                {e.facts.map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-mute">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}
              </dl>
              <p className="mt-4 text-mute">{e.text}</p>
              <a href={e.href} target="_blank" rel="noopener" className={`${link} mt-5`}><IgIcon className="size-5" /> Watch the reel on Instagram</a>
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
    <Section id="classes" title="Evening batches, every week" intro="Dance and Zumba after school and work hours. Fees are shared on WhatsApp.">
      <div className="grid gap-5 md:grid-cols-2">
        {CLASSES.map((c, i) => (
          <article key={c.name} className="rv rounded-xl border border-line bg-raised p-6 transition-colors hover:border-white/40 md:p-8" style={{ transitionDelay: `${i * 90}ms` }}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-display text-5xl uppercase">{c.name}</h3>
              <p className="flex items-center gap-2 font-display text-2xl"><Eq className="text-white/50" />{c.time}</p>
            </div>
            <dl className="mt-6 divide-y divide-line border-t border-line text-[15px]">
              {[['Days', c.days], ['For', c.who], ['What you learn', c.what]].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 py-3"><dt className="text-mute">{k}</dt><dd className="text-right">{v}</dd></div>
              ))}
            </dl>
            <a href="#trial" onClick={() => pick(c.name)} className={`${btnLine} mt-6 w-full`}>Book a {c.name.toLowerCase()} trial</a>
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
  useEffect(() => { if (open !== null) { if (!dlg.current?.open) dlg.current?.showModal(); } else dlg.current?.close(); }, [open]);
  const step = (d: number) => setOpen((o) => (o === null ? o : (o + d + GALLERY.length) % GALLERY.length));
  const onKey = (e: RKE) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
  return (
    <Section id="gallery" title="On the floor and on stage" intro="Photos from the studio’s Instagram. Tap a photo to enlarge it." className="bg-raised/50">
      <ul className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4">
        {GALLERY.map((g, i) => {
          const cls = 'rv group relative block h-full w-full overflow-hidden rounded-lg border border-white/10';
          const inner = (
            <>
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              {g.reel && <span className="absolute inset-0 grid place-items-center bg-black/30"><span className="grid size-14 place-items-center rounded-full bg-white"><svg viewBox="0 0 24 24" className="ml-1 size-6 fill-black" aria-hidden><path d="M8 5v14l11-7z" /></svg></span></span>}
            </>
          );
          return (
            <li key={g.src} className={g.wide ? 'col-span-2' : ''}>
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
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="grid size-11 place-items-center rounded-lg border border-white/30 hover:border-white">‹</button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="grid size-11 place-items-center rounded-lg border border-white/30 hover:border-white">›</button>
                <button type="button" onClick={() => setOpen(null)} className="rounded-lg bg-white px-4 text-sm font-semibold text-black">Close</button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
      <a href={SOCIAL.studio} target="_blank" rel="noopener" className={`${btnLine} mt-8`}><IgIcon className="size-5" /> See more on Instagram</a>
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
  const set = (k: keyof F) => (e: { target: { value: string } }) => { setF((p) => ({ ...p, [k]: e.target.value })); setErrs((p) => ({ ...p, [k]: undefined })); if (k === 'cls') setCls(e.target.value); };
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
      <form onSubmit={submit} noValidate className="rv grid gap-5 rounded-xl border border-white/15 bg-raised p-5 md:grid-cols-2 md:p-8">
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
          <button className={`${btnRed} w-full text-lg`}><WaIcon className="size-5" /> Send on WhatsApp</button>
          {sent && <p role="status" className="mt-3 text-center text-sm text-mute">WhatsApp opened with your details. Press send there and the studio will reply.</p>}
        </div>
      </form>
    </Section>
  );
}

/* ---------- Visit ---------- */

function Visit() {
  return (
    <Section id="visit" title="Find us in Gottigere" className="bg-raised/50">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rv rounded-xl border border-line bg-black p-6 md:p-8">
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
            <a href={ADDRESS.directions} target="_blank" rel="noopener" className={btnWhite}>Get directions</a>
            <a href={TEL} className={btnLine}>Call {PHONE_DISPLAY}</a>
            <a href={waLink(TRIAL_MSG)} target="_blank" rel="noopener" className={`${btnLine} border-wa/60 hover:border-wa`}><WaIcon className="size-5 text-wa" /> WhatsApp</a>
          </div>
        </div>
        <iframe title="Map of DBeats Dance Studio, Gottigere" src={ADDRESS.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="rv h-96 w-full rounded-xl border border-line md:h-full md:min-h-[28rem] [filter:grayscale(1)_invert(.9)_contrast(.9)]" />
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
          <a href={TEL} className="mt-2 block text-mute hover:text-white">{PHONE_DISPLAY}</a>
        </div>
        <div>
          <p className="font-semibold">Instagram</p>
          <a href={SOCIAL.studio} target="_blank" rel="noopener" className="mt-2 flex items-center gap-2 text-mute hover:text-white"><IgIcon className="size-4" /> {SOCIAL.studioHandle}</a>
          <a href={SOCIAL.founder} target="_blank" rel="noopener" className="mt-2 flex items-center gap-2 text-mute hover:text-white"><IgIcon className="size-4" /> {SOCIAL.founderHandle} (founder)</a>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-line px-4 pt-6 text-sm text-mute md:px-8">© {new Date().getFullYear()} DBeats Dance Studio. Demo preview prepared by Bipin.</p>
    </footer>
  );
}

function FloatingWa() {
  return (
    <a href={waLink(TRIAL_MSG)} target="_blank" rel="noopener" aria-label="Chat with DBeats on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-wa px-5 py-3.5 font-semibold text-black shadow-[0_10px_30px_-10px_rgb(37_211_102/0.6)] md:hidden">
      <WaIcon className="size-5" /> WhatsApp
    </a>
  );
}

export default function App() {
  const [cls, setCls] = useState('');
  return (
    <>
      <a href="#wins" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      <Backdrop />
      <Nav />
      <main>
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
