import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Pause, Play, ExternalLink } from 'lucide-react';
import { TRUSTPILOT, TRUSTPILOT_REVIEWS, TRUSTPILOT_TRUSTBOX_CODE } from './trustpilot';

const reviews = TRUSTPILOT_REVIEWS.filter((r) => r.text.trim() !== '');
// Dates are links only when every shown review has a reviewer URL, so the cards stay consistent.
const linkDates = reviews.every((r) => r.url);
const TRUSTBOX_SCRIPT = 'https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js';

type TrustpilotWindow = Window & { Trustpilot?: { loadFromElement: (el: Element, force?: boolean) => void } };

/** The official widget, used instead of the quotes once its code is supplied. */
function TrustBox() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const load = () => {
      const el = host.current?.querySelector('.trustpilot-widget');
      if (el) (window as TrustpilotWindow).Trustpilot?.loadFromElement(el, true);
    };
    let script = document.querySelector<HTMLScriptElement>(`script[src="${TRUSTBOX_SCRIPT}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = TRUSTBOX_SCRIPT;
      script.async = true;
      document.head.appendChild(script);
    }
    load();
    script.addEventListener('load', load);
    return () => script?.removeEventListener('load', load);
  }, []);
  return <div ref={host} dangerouslySetInnerHTML={{ __html: TRUSTPILOT_TRUSTBOX_CODE }} />;
}

const AUTOPLAY_MS = 3000;
const SWIPE_PX = 40;
const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** Decorative quotation mark: filled to open, outlined (and turned) to close. */
function QuoteMark({ closing = false }: { closing?: boolean }) {
  const mark = 'M19 4C9 7 3 15 3 26c0 6 4 10 9 10s8.5-3.8 8.5-8.7S17 19 12.5 19c-.8 0-1.5.1-2.1.3C11 15 14.5 10.6 20.5 8Z';
  return (
    <svg className="rt-quote" viewBox="0 0 48 40" aria-hidden="true" focusable="false">
      <g
        transform={closing ? 'rotate(180 24 20)' : undefined}
        fill={closing ? 'none' : 'currentColor'}
        stroke="currentColor"
        strokeWidth={closing ? 2 : 0}
        strokeLinejoin="round"
      >
        <path d={mark} />
        <path d={mark} transform="translate(24 0)" />
      </g>
    </svg>
  );
}

export default function Testimonials() {
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const n = reviews.length;
  // prev + dir drive the slide: the old review leaves one side as the new one enters from the other.
  const [slide, setSlide] = useState<{ active: number; prev: number | null; dir: 'next' | 'back' }>({
    active: 0,
    prev: null,
    dir: 'next',
  });
  const [selected, setSelected] = useState(false);
  const [suppress, setSuppress] = useState(false); // hides hover/focus colour after a deselect, until the pointer/focus leaves
  const [playing, setPlaying] = useState(!reduce);
  const [hover, setHover] = useState(false);
  const [kbdFocus, setKbdFocus] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const { active, prev, dir } = slide;

  // The card is only as tall as the review on screen; its height animates between reviews.
  const stack = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  useLayoutEffect(() => {
    const el = stack.current?.children[active] as HTMLElement | undefined;
    if (!el) return;
    const measure = () => setHeight(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);

  const show = (index: number, direction: 'next' | 'back') => {
    if (!n) return;
    setSlide((s) => {
      const to = ((index % n) + n) % n;
      return to === s.active ? s : { active: to, prev: s.active, dir: direction };
    });
  };
  // Anything the visitor does by hand stops autoplay until they press resume.
  const manual = (index: number, direction: 'next' | 'back') => {
    setPlaying(false);
    show(index, direction);
  };

  // Autoplay waits while the carousel is hovered or has keyboard focus, so a review can be read.
  useEffect(() => {
    if (!playing || hover || kbdFocus || n < 2) return;
    const id = window.setTimeout(() => show(active + 1, 'next'), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, playing, hover, kbdFocus]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = ref.current?.querySelectorAll('.testimonial-reveal');
            els?.forEach((el, i) => setTimeout(() => el.classList.add('visible'), i * 100));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const onFocusIn = (e: React.FocusEvent) => {
    try {
      if ((e.target as HTMLElement).matches(':focus-visible')) setKbdFocus(true);
    } catch {
      /* :focus-visible unsupported */
    }
  };
  const onFocusOut = (e: React.FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setKbdFocus(false);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    swiped.current = false;
    touch.current = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!touch.current) return;
    const dx = e.clientX - touch.current.x;
    const dy = e.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) return;
    swiped.current = true;
    if (dx < 0) manual(active + 1, 'next');
    else manual(active - 1, 'back');
  };

  return (
    <section ref={ref} id="reviews" className="py-24 bg-[#e7e4de]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="testimonial-reveal reveal inline-flex items-center gap-2 bg-[#a5b387] text-brand-dark text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <Star size={12} className="fill-brand-dark text-brand-dark" />
            Patient Reviews
          </div>
          <h2 className="testimonial-reveal reveal stagger-1 text-4xl sm:text-5xl font-normal text-brand-dark mb-4 tracking-normal">
            What our patients say
          </h2>
          <p className="testimonial-reveal reveal stagger-2 text-brand-dark font-light text-lg">
            Personal experiences, shared with care.
          </p>
          <p className="testimonial-reveal reveal stagger-3 mt-5">
            <a className="rt-link font-semibold text-sm sm:text-base" href={TRUSTPILOT.url} {...newTab}>
              Rated {TRUSTPILOT.label} on Trustpilot – {TRUSTPILOT.score} from {TRUSTPILOT.count} reviews
            </a>
          </p>
        </div>

        <div className="testimonial-reveal reveal stagger-3 max-w-3xl mx-auto">
          {TRUSTPILOT_TRUSTBOX_CODE ? (
            <TrustBox />
          ) : (
            n > 0 && (
              <div
                role="group"
                aria-roledescription="carousel"
                aria-label="Patient reviews"
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(false)}
                onFocus={onFocusIn}
                onBlur={onFocusOut}
              >
                <div
                  className="rt-card rounded-3xl p-6 sm:p-12 relative overflow-hidden"
                  data-selected={selected}
                  data-suppress={suppress}
                  onPointerDown={onPointerDown}
                  onPointerUp={onPointerUp}
                  onPointerLeave={() => setSuppress(false)}
                  onBlur={() => setSuppress(false)}
                >
                  {/* Whole-card toggle sits behind the content, so the controls below never reach it */}
                  <button
                    type="button"
                    className="rt-hit absolute inset-0 z-0 w-full h-full rounded-3xl"
                    aria-pressed={selected}
                    aria-label="Highlight the review card and pause"
                    onClick={() => {
                      if (swiped.current) return;
                      setPlaying(false);
                      if (selected) setSuppress(true);
                      setSelected(!selected);
                    }}
                  />
                  <div className="relative z-10 pointer-events-none">
                    <div className="flex justify-between items-start mb-4">
                      <QuoteMark />
                      <QuoteMark closing />
                    </div>
                    <div ref={stack} className="rt-stack" style={{ height }} aria-live={playing ? 'off' : 'polite'}>
                      {reviews.map((r, i) => (
                        <figure
                          key={r.name}
                          className={`rt-slide ${i === active ? 'on' : i === prev ? 'off' : ''} ${prev === null ? '' : dir}`}
                          aria-hidden={i === active ? undefined : true}
                        >
                          <div className="flex gap-1 mb-4" role="img" aria-label={`${r.rating} out of 5 stars`}>
                            {[...Array(r.rating)].map((_, k) => (
                              <Star key={k} size={20} className="rt-star" fill="currentColor" />
                            ))}
                          </div>
                          {r.title && <h3 className="rt-title font-semibold text-xl mb-3">{r.title}</h3>}
                          <blockquote className="rt-text font-light text-lg sm:text-xl leading-relaxed">{r.text}</blockquote>
                          <figcaption className="flex items-center justify-between flex-wrap gap-x-4 gap-y-4 mt-7">
                            <span className="flex items-center gap-4">
                            <span className="w-12 h-12 rounded-full bg-[#a5b387] text-brand-dark flex items-center justify-center flex-shrink-0 font-semibold text-lg" aria-hidden="true">
                              {r.name.replace(/^(Mrs|Mr|Ms|Miss)\s+/, '')[0]}
                            </span>
                            <span>
                              <span className="rt-name block font-semibold">{r.name}</span>
                              {linkDates ? (
                                <a className="rt-date block font-light text-sm underline pointer-events-auto" href={r.url} tabIndex={i === active ? 0 : -1} {...newTab}>
                                  {r.date}
                                </a>
                              ) : (
                                <span className="rt-date block font-light text-sm">{r.date}</span>
                              )}
                            </span>
                            </span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between flex-wrap gap-4 mt-6">
                  <div className="rt-dots">
                    {reviews.map((r, i) => (
                      <button
                        key={r.name}
                        type="button"
                        className="rt-dot"
                        aria-label={`Show review ${i + 1} of ${n}`}
                        aria-current={i === active ? 'true' : undefined}
                        onClick={() => manual(i, i > active ? 'next' : 'back')}
                      />
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      className="rt-btn rt-pp"
                      aria-label={playing ? 'Pause automatic review rotation' : 'Resume automatic review rotation'}
                      onClick={() => setPlaying(!playing)}
                    >
                      {playing ? <Pause size={18} /> : <Play size={18} />}
                    </button>
                    <button type="button" className="rt-btn rt-prev" aria-label="Previous review" onClick={() => manual(active - 1, 'back')}>
                      <ChevronLeft size={20} />
                    </button>
                    <button type="button" className="rt-btn rt-next" aria-label="Next review" onClick={() => manual(active + 1, 'next')}>
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            )
          )}

          <p className="text-center mt-8">
            <a className="rt-link font-semibold text-sm sm:text-base" href={TRUSTPILOT.url} {...newTab}>
              Read all {TRUSTPILOT.count} reviews on Trustpilot
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
