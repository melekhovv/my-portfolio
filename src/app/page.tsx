import { ArrowDown, ArrowUp, ArrowUpRight, Github, Mail, Send } from "lucide-react";
import { HeroMeme } from "@/components/ui/hero-meme";
import {
  HeaderMotion,
  HeroIntro,
  MaskedLine,
  Reveal,
  SpotlightSurface,
} from "@/components/ui/motion";
import { Projects } from "@/components/ui/projects";
import { ShowcaseSlider } from "@/components/ui/showcase-slider";

const telegram = "https://t.me/melekhovv";
const github = "https://github.com/melekhovv";

export default function Home() {
  return (
    <div className="wrap" id="top">
      <HeaderMotion className="glass">
        <a className="logo" href="#top" aria-label="Андрей Мелехов, в начало">
          <svg width="51" height="28" viewBox="0 0 51 28" fill="none" aria-hidden="true">
            <path
              d="M3 25 15 3h1l7 22L30 3h1l6 14 10-14h1l-2 22M10 19h11"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <nav>
          <a href="#projects">Проекты</a>
          <a href="#showcase">В деталях</a>
          <a href="#about">Обо мне</a>
          <a href="#cta">Контакты</a>
        </nav>
        <a className="pill glass" href={telegram} target="_blank" rel="noreferrer">
          Связаться <ArrowUpRight size={17} />
        </a>
      </HeaderMotion>
      <main>
        <section className="hero">
          <div className="intro">
            <HeroIntro delay={0.08}>
              <div className="role">Fullstack-разработчик</div>
            </HeroIntro>
            <h1>
              <MaskedLine delay={0.14}>Андрей</MaskedLine>
              <MaskedLine delay={0.26}>
                <span className="hero-surname">Мелехов</span>
              </MaskedLine>
            </h1>
            <HeroIntro delay={0.36}>
              <p>
                Создаю сайты и веб-сервисы —
                <br />
                от первого макета до запуска.
              </p>
            </HeroIntro>
            <HeroIntro delay={0.44}>
              <div className="actions">
                <a className="pill primary" href="#projects">
                  Смотреть проекты <ArrowDown size={18} />
                </a>
                <a className="pill glass" href={github} target="_blank" rel="noreferrer">
                  <Github size={18} /> GitHub
                </a>
              </div>
            </HeroIntro>
          </div>
          <HeroMeme />
        </section>
        <Projects />
        <ShowcaseSlider />
        <section id="about" className="lower">
          <Reveal>
            <h2>Обо мне</h2>
          </Reveal>
          <div>
            <Reveal delay={0.08}>
              <p>
                Я Андрей, fullstack-разработчик. Больше четырёх лет занимаюсь веб-разработкой.
                Проектирую интерфейсы, пишу клиентскую и серверную части, запускаю сайты.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p>
                В Слотти я работал над тем, как перенести запись из переписки в расписание. В
                RIVALS — над тем, как выбрать номинантов и увидеть результаты голосования.
              </p>
            </Reveal>
          </div>
        </section>
        <Reveal>
          <SpotlightSurface className="glass" id="cta" as="section">
            <h2>Обсудим проект?</h2>
            <div className="actions">
              <a className="pill primary" href={telegram}>
                <Send size={18} />
                Telegram
              </a>
              <a className="pill glass" href="mailto:anrewje@gmail.com">
                <Mail size={18} />
                anrewje@gmail.com
              </a>
            </div>
          </SpotlightSurface>
        </Reveal>
      </main>
      <footer>
        © {new Date().getFullYear()} Андрей Мелехов{" "}
        <a href="#top">
          Наверх <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
