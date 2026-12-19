"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { LUXURY_EASE, Reveal, updateSpotlight } from "./motion";

type Slide = {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  badge: string;
  shortLabel: string;
  title: string;
  description: string;
  stack: string;
  href: string;
};

const slides: Slide[] = [
  {
    id: "slotti-screen",
    type: "image",
    src: "/projects/slotti-screen.webp",
    badge: "Product UI",
    shortLabel: "Слотти · Запись",
    title: "Слотти — интерфейс расписания",
    description:
      "Сообщение клиента из Telegram и черновик визита рядом — проверка деталей и подтверждение в один клик.",
    stack: "Next.js · TypeScript · Telegram",
    href: "https://slottiapp.ru/",
  },
  {
    id: "rivals-screen",
    type: "image",
    src: "/projects/rivals-screen.webp",
    badge: "Web App",
    shortLabel: "RIVALS · Главная",
    title: "RIVALS 2026 — витрина премии",
    description:
      "Высококонтрастный первый экран, быстрый переход к номинациям и голосование без регистрации.",
    stack: "Next.js · Prisma · PostgreSQL",
    href: "https://rivals2026.slottiapp.ru/",
  },
  {
    id: "slotti-video",
    type: "video",
    src: "/projects/slotti-ui.mp4",
    poster: "/projects/slotti.webp",
    badge: "Live UI",
    shortLabel: "Слотти · В работе",
    title: "Слотти — динамика интерфейса",
    description:
      "Плавная смена статусов, мгновенный отклик карточек и понятный сценарий бронирования.",
    stack: "React · Motion · Responsive",
    href: "https://slottiapp.ru/",
  },
  {
    id: "rivals-video",
    type: "video",
    src: "/projects/rivals-ui.mp4",
    poster: "/projects/rivals.webp",
    badge: "Interactive",
    shortLabel: "RIVALS · Голосование",
    title: "RIVALS 2026 — выбор фаворитов",
    description:
      "Полноэкранные списки участников, плавный выбор номинантов и раздел «Мои голоса».",
    stack: "Fullstack · TypeScript · UX",
    href: "https://rivals2026.slottiapp.ru/",
  },
];

const AUTOPLAY_MS = 6500;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction * 56,
    opacity: 0,
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction * -42,
    opacity: 0,
    scale: 0.985,
  }),
};

function SlideVideo({
  src,
  poster,
  active,
  inView,
  title,
}: {
  src: string;
  poster?: string;
  active: boolean;
  inView: boolean;
  title: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active && inView) {
      el.play().catch(() => {
        /* autoplay might be blocked in strict environments */
      });
    } else {
      el.pause();
    }
  }, [active, inView]);

  return (
    <video
      ref={ref}
      className="slider-media"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      aria-label={title}
      draggable={false}
    />
  );
}

export function ShowcaseSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);

  const count = slides.length;
  const active = slides[index];
  const isPlaying = !paused && !hovered && !focused && inView && !reducedMotion;

  const paginate = useCallback(
    (delta: number) => {
      setSlide(([prev]) => {
        const next = (prev + delta + count) % count;
        return [next, delta >= 0 ? 1 : -1];
      });
    },
    [count]
  );

  const goTo = useCallback(
    (target: number) => {
      setSlide(([prev]) => {
        if (target === prev) return [prev, 1];
        return [target, target > prev ? 1 : -1];
      });
    },
    []
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => paginate(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, isPlaying, paginate]);

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      paginate(1);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      paginate(-1);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      paginate(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      paginate(-1);
    }
  }

  const numberLabel = String(index + 1).padStart(2, "0");
  const totalLabel = String(count).padStart(2, "0");

  return (
    <section
      id="showcase"
      ref={sectionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Интерфейсы проектов в деталях"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      <Reveal>
        <div className="heading">
          <h2>
            В деталях
            <span className="count slider-counter" aria-live="polite">
              <span className="slider-counter-window">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.span
                    key={index}
                    custom={direction}
                    initial={{ y: direction > 0 ? "100%" : "-100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: direction > 0 ? "-100%" : "100%", opacity: 0 }}
                    transition={{ duration: 0.36, ease: LUXURY_EASE }}
                    className="slider-counter-num"
                  >
                    {numberLabel}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="slider-counter-sep">/</span>
              <span>{totalLabel}</span>
            </span>
          </h2>

          <div className="slider-controls">
            <button
              type="button"
              className="slider-btn glass"
              aria-label={paused ? "Запустить автопрокрутку" : "Пауза автопрокрутки"}
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
            </button>
            <button
              type="button"
              className="slider-btn glass"
              aria-label="Предыдущий слайд"
              onClick={() => paginate(-1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="slider-btn glass"
              aria-label="Следующий слайд"
              onClick={() => paginate(1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="slider-shell glass spotlight" onPointerMove={updateSpotlight}>
          <div className="slider-stage">
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.div
                key={active.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.58, ease: LUXURY_EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragEnd={handleDragEnd}
                className="slider-slide"
              >
                {active.type === "video" ? (
                  <SlideVideo
                    src={active.src}
                    poster={active.poster}
                    active={true}
                    inView={inView}
                    title={active.title}
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="slider-media"
                    src={active.src}
                    alt={active.title}
                    draggable={false}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <div className="slider-badge" aria-hidden="true">
              <span>{numberLabel}</span>
              <span className="slider-badge-dot" />
              <span>{active.badge}</span>
            </div>
          </div>

          <div className="slider-caption">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="slider-caption-inner"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.34, ease: LUXURY_EASE }}
              >
                <div className="slider-caption-text">
                  <h3>{active.title}</h3>
                  <p>{active.description}</p>
                  <div className="slider-meta">{active.stack}</div>
                </div>
                <a
                  className="pill primary slider-open"
                  href={active.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Открыть <ArrowUpRight size={17} />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="slider-rail" role="tablist" aria-label="Слайды интерфейсов">
          {slides.map((slide, i) => {
            const isActive = i === index;
            const slideNum = String(i + 1).padStart(2, "0");
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-current={isActive ? "true" : undefined}
                className="slider-tab"
                onClick={() => goTo(i)}
              >
                <span className="slider-track" aria-hidden="true">
                  {isActive && isPlaying && (
                    <motion.span
                      key={`${slide.id}-playing`}
                      className="slider-fill"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                    />
                  )}
                  {isActive && !isPlaying && <span className="slider-fill slider-fill-static" />}
                </span>
                <span className="slider-tab-label">
                  <span className="slider-tab-num">{slideNum}</span>
                  <span className="slider-tab-text">{slide.shortLabel}</span>
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
