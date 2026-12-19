export type Project = {
  id: string;
  challenge: string;
  solution: string;
  stack: string[];
  title: string;
  type: "Сайты" | "Игры";
  category: string;
  description: string;
  url: string;
  cover: string;
  screenshot: string;
  video?: string;
};

export const projects: Project[] = [
  {
    id: "slotti",
    title: "Слотти",
    challenge: "Мастер договаривается с клиентом в Telegram, а расписание ведёт отдельно. Приходится искать в переписке время, уточнять услугу и вручную переносить данные в календарь.",
    solution: "Я поставил сообщение и черновик записи рядом. Мастер может сверить услугу, время и стоимость до подтверждения. После нажатия кнопки статус меняется прямо в карточке, а визит появляется в расписании.",
    stack: ["Next.js", "React", "TypeScript", "Telegram"],
    type: "Сайты",
    category: "Сервис онлайн-записи",
    description: "Слотти находит дату, время и услугу в сообщении клиента из Telegram. Мастеру остаётся проверить детали и подтвердить запись в календаре.",
    url: "https://slottiapp.ru/",
    cover: "/projects/slotti.webp",
    screenshot: "/projects/slotti-screen.webp",
    video: "/projects/slotti-ui.mp4",
  },
  {
    id: "rivals",
    title: "RIVALS 2026",
    challenge: "У премии много номинаций. Зрителю важно быстро найти нужную категорию, рассмотреть участников и не потерять уже сделанный выбор.",
    solution: "Я выделил главные номинации крупными карточками. Внутри каждой открывается полноэкранный список участников. Зритель сначала выбирает кандидата, затем подтверждает голос. В разделе «Мои голоса» удобно проверить, за кого уже проголосовал.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    type: "Сайты",
    category: "Сайт интернет-премии",
    description: "Ежегодная премия за события, людей и мемы года. Зрители выбирают фаворитов в каждой номинации без регистрации, а организаторы следят за голосованием и публикуют итоги.",
    url: "https://rivals2026.slottiapp.ru/",
    cover: "/projects/rivals.webp",
    screenshot: "/projects/rivals-screen.webp",
    video: "/projects/rivals-ui.mp4",
  },
];
