import type { Metadata } from "next";
import { BlurryBlob } from "@/components/animata/blurry-blob";
import { MotionProvider } from "@/components/ui/motion";
import "./globals.css";

const title = "Андрей Мелехов — Fullstack-разработчик";
const description =
  "Портфолио Андрея Мелехова. Сайты, веб-сервисы и игры. Проекты Слотти и RIVALS 2026, обо мне и контакты.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Андрей Мелехов" }],
  openGraph: { title, description, type: "website", locale: "ru_RU" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <BlurryBlob />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
