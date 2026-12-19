"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Gamepad2, Globe, LayoutGrid, Pause, Play, X } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { LUXURY_EASE, Reveal, SPRING_SNAPPY, updateSpotlight } from "./motion";
import { RivalsDemo, SlottiDemo } from "./project-demo";

const filters = [
  { label: "Все", Icon: LayoutGrid },
  { label: "Сайты", Icon: Globe },
  { label: "Игры", Icon: Gamepad2 },
] as const;

const ProjectCard = forwardRef<
  HTMLElement,
  {
    project: Project;
    index: number;
    stopPlayback: () => void;
  }
>(function ProjectCard({ project, index, stopPlayback }, ref) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const slotti = project.id === "slotti";
  const game = project.type === "Игры";

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.pause();
    });
    observer.observe(player);
    return () => observer.disconnect();
  }, []);

  function changeDialog(next: boolean) {
    if (next) stopPlayback();
    setOpen(next);
  }

  return (
    <Dialog.Root open={open} onOpenChange={changeDialog}>
      <motion.article
        ref={ref}
        layout
        className="card glass spotlight"
        onPointerMove={updateSpotlight}
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, delay: index * 0.09, ease: LUXURY_EASE }}
      >
        <Dialog.Trigger className="case-trigger">
          <span className="tour" style={{ backgroundImage: `url(${project.cover})` }}>
            {project.video && (
              <video
                ref={video}
                src={project.video}
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                poster={project.cover}
                onPlaying={() => {
                  setStarted(true);
                  setPlaying(true);
                }}
                onEnded={() => setStarted(false)}
                onPause={() => setPlaying(false)}
                onError={() => setFailed(true)}
              />
            )}
          </span>
          <span className="caption">
            <span>
              <strong>{project.title}</strong>
              {project.category}
            </span>
            <span className="arrow glass">
              <ArrowUpRight />
            </span>
          </span>
        </Dialog.Trigger>
        {project.video && !failed && (
          <button
            type="button"
            className="play-tour"
            aria-label={`${playing ? "Пауза" : "Смотреть видео"} — ${project.title}`}
            onClick={() => {
              const player = video.current;
              if (!player) return;
              if (player.paused) {
                stopPlayback();
                player.play().catch(() => setPlaying(false));
              } else {
                player.pause();
              }
            }}
          >
            {playing ? <Pause size={15} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
            {playing ? "Пауза" : started ? "Продолжить" : "Видео"}
          </button>
        )}
      </motion.article>
      <Dialog.Portal forceMount>
        <div style={{ display: "contents" }}>
          <AnimatePresence>
            {open && (
              <Dialog.Overlay key="overlay" asChild forceMount>
                <motion.div
                  className="overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: LUXURY_EASE }}
                />
              </Dialog.Overlay>
            )}
            {open && (
              <Dialog.Content key="content" asChild forceMount>
                <motion.div
                  className="detail glass"
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 12 }}
                  transition={{ duration: 0.36, ease: LUXURY_EASE }}
                >
                  <div className="case-bar">
                    <span>{project.category}</span>
                    <Dialog.Close className="close" aria-label="Закрыть">
                      <X size={20} />
                    </Dialog.Close>
                  </div>
                  <div className="case-content">
                    <Dialog.Title>{project.title}</Dialog.Title>
                    <Dialog.Description>{project.description}</Dialog.Description>
                    {(slotti || project.id === "rivals") && (
                      <>
                        <h3>{slotti ? "Из переписки в расписание" : "Выбор номинации"}</h3>
                        <p>
                          {slotti
                            ? "Выберите услугу и подтвердите запись. Это демо, данные останутся в этом окне."
                            : "Нажмите на карточку, чтобы узнать тему номинации. Здесь можно изучить интерфейс без участия в голосовании."}
                        </p>
                        {slotti ? <SlottiDemo /> : <RivalsDemo />}
                      </>
                    )}
                    <div className="case-story">
                      <div>
                        <h3>Задача</h3>
                        <p>{project.challenge}</p>
                      </div>
                      <div>
                        <h3>Как я её решил</h3>
                        <p>{project.solution}</p>
                      </div>
                    </div>
                    <h3>{game ? "Игровой экран" : "Главная страница"}</h3>
                    <div
                      className="cover"
                      role="img"
                      aria-label={`Главная страница сайта ${project.title}`}
                      style={{ backgroundImage: `url(${project.screenshot})` }}
                    />
                    <div className="case-end">
                      <span>{project.stack.join(" · ")}</span>
                      <a className="pill primary" target="_blank" rel="noreferrer" href={project.url}>
                        {game ? "Открыть игру" : "Открыть сайт"} <ArrowUpRight size={18} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </Dialog.Content>
            )}
          </AnimatePresence>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
});

export function Projects() {
  const cards = useRef<HTMLDivElement>(null);
  const stopPlayback = () =>
    cards.current?.querySelectorAll("video").forEach((player) => player.pause());
  const [selected, select] = useState<(typeof filters)[number]["label"]>("Все");
  const visible = projects.filter((p) => selected === "Все" || p.type === selected);
  const countText = String(visible.length).padStart(2, "0");

  return (
    <section id="projects">
      <Reveal>
        <div className="heading">
          <h2>
            Проекты
            <span className="count count-window" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={countText}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.28, ease: LUXURY_EASE }}
                  style={{ display: "inline-block" }}
                >
                  {countText}
                </motion.span>
              </AnimatePresence>
            </span>
          </h2>
          <div className="filters glass" role="group" aria-label="Фильтр проектов">
            {filters.map(({ label, Icon }) => {
              const active = selected === label;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => select(label)}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      className="filter-pill-bg"
                      transition={SPRING_SNAPPY}
                    />
                  )}
                  <span className="filter-label">
                    <Icon size={16} />
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>
      <div className="cards" aria-live="polite" ref={cards}>
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} stopPlayback={stopPlayback} />
          ))}
          {!visible.length && (
            <motion.div
              key="empty"
              className="empty glass"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.42, ease: LUXURY_EASE }}
            >
              <Gamepad2 size={44} />
              <h3>Здесь появятся мои игры</h3>
              <button type="button" className="pill primary" onClick={() => select("Сайты")}>
                Посмотреть сайты
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
