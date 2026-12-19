"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { LUXURY_EASE, SPRING_SNAPPY } from "./motion";

const bookings = [
  [
    "Маникюр",
    "Анна",
    "Юля, привет! Можно в пятницу в 15:30 на маникюр с покрытием?",
    "Маникюр с покрытием",
    "15:30 – 17:00",
    "2 600 ₽",
  ],
  [
    "Брови",
    "Мария",
    "Привет! Запиши меня на коррекцию и окрашивание бровей в пятницу к 12:00, пожалуйста.",
    "Коррекция и окрашивание бровей",
    "12:00 – 13:00",
    "1 800 ₽",
  ],
  [
    "Ресницы",
    "Алина",
    "Юля, добрый день! Хочу на ламинирование ресниц в пятницу в 10:00. Есть место?",
    "Ламинирование ресниц",
    "10:00 – 11:30",
    "2 400 ₽",
  ],
];

export function SlottiDemo() {
  const [index, choose] = useState(0);
  const [saved, save] = useState<number[]>([]);
  const [, name, message, service, time, price] = bookings[index];
  const done = saved.includes(index);

  return (
    <div className="booking">
      <div className="booking-top">
        <b>Слотти</b>
        <div>
          {bookings.map(([label], i) => {
            const active = i === index;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => choose(i)}
              >
                {active && (
                  <motion.span
                    layoutId="slotti-demo-tab"
                    className="booking-tab-bg"
                    transition={SPRING_SNAPPY}
                  />
                )}
                <span className="booking-tab-label">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="booking-flow">
        <div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
            >
              <b>{name} · Telegram</b>
              <p>{message}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <ArrowRight size={20} />
        <div aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
            >
              <b>{service}</b>
              <div className="price">
                <span>
                  Пятница
                  <br />
                  {time}
                </span>
                <b>{price}</b>
              </div>
              <button
                type="button"
                className="book"
                aria-pressed={done}
                onClick={() =>
                  save(done ? saved.filter((i) => i !== index) : [...saved, index])
                }
              >
                {done ? (
                  <>
                    В расписании <RotateCcw size={15} />
                  </>
                ) : (
                  <>
                    Подтвердить запись <Check size={16} />
                  </>
                )}
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

const nominations = [
  ["meme", "Мем года", "Какая шутка разошлась по чатам и осталась в них на весь год?"],
  ["fail", "Фейл года", "Какой неожиданный провал запомнился сильнее любой победы?"],
  ["meeting", "Встреча года", "Какой совместный выход стал главным событием для зрителей?"],
];

export function RivalsDemo() {
  const [index, choose] = useState(0);
  return (
    <div className="awards">
      <div className="award-logo" role="img" aria-label="RIVALS 2026" />
      <div className="nom-list">
        {nominations.map(([icon, name], i) => (
          <button
            key={icon}
            type="button"
            aria-pressed={index === i}
            onClick={() => choose(i)}
          >
            <span style={{ backgroundImage: `url(/projects/${icon}.webp)` }} />
            {name}
          </button>
        ))}
      </div>
      <div className="awards-desc" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.26, ease: LUXURY_EASE }}
          >
            {nominations[index][2]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
