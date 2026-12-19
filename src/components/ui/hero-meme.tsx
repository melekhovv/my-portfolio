"use client";

import { useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { LUXURY_EASE, SPRING_SNAPPY } from "./motion";

const questions = [
  "Сколько ещё раз переделаем первый экран?",
  "Сколько багов появилось, когда ты починил один?",
  "Сколько файлов называется «финал»?",
  "Сколько часов ушло на «там на пять минут»?",
  "Сколько раз ты нажал «Сохранить» для верности?",
];

export function HeroMeme() {
  const [index, setIndex] = useState(0);
  const [spins, setSpins] = useState(0);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tileX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const tileY = useSpring(rawY, { stiffness: 120, damping: 20 });
  const oppX = useTransform(tileX, (v) => -v);
  const oppY = useTransform(tileY, (v) => -v);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    rawX.set(nx * 7);
    rawY.set(ny * 7);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  function cycleQuestion() {
    setIndex((i) => (i + 1) % questions.length);
    setSpins((s) => s + 1);
  }

  return (
    <motion.figure
      className="art"
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.22, ease: LUXURY_EASE }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <button
        type="button"
        className="meme-question glass"
        title="Ещё вопрос"
        onClick={cycleQuestion}
      >
        <span className="meme-question-text" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 7, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -7, filter: "blur(4px)" }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              style={{ display: "block" }}
            >
              {questions[index]}
            </motion.span>
          </AnimatePresence>
        </span>
        <motion.span
          className="meme-refresh"
          animate={{ rotate: spins * 180 }}
          transition={SPRING_SNAPPY}
        >
          <RefreshCw size={17} aria-label="Сменить вопрос" />
        </motion.span>
      </button>
      <div
        className="dev-cat"
        role="img"
        aria-label="Рыжий кот за ноутбуком разводит лапами. Шесть-семь!"
      >
        <motion.span className="tile glass" style={{ x: tileX, y: tileY }}>
          6
        </motion.span>
        <motion.span className="tile glass" style={{ x: oppX, y: oppY }}>
          7
        </motion.span>
      </div>
    </motion.figure>
  );
}
