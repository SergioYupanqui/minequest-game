import type { Metadata } from "next";
import "./globals.css";
import { TopBar } from "@/components/TopBar";
import { Fredoka } from "next/font/google";
import logo from "../../logo-game.png";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "MineQuest Áncash (MVP)",
  description: "Juego educativo interactivo sobre canon minero y participación ciudadana.",
  icons: {
    icon: [{ url: logo.src, type: "image/png" }],
    apple: [{ url: logo.src, type: "image/png" }]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={fredoka.className}>
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(11,31,59,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,31,59,0.14)_1px,transparent_1px)] [background-size:48px_48px]" />
          <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_0%,rgba(212,175,55,0.10),transparent_60%)]" />
        </div>

        <div className="relative z-10">
          <TopBar />
          <main className="mx-auto max-w-6xl px-4 pb-24 pt-6">
            <div className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-3 rounded-[32px] bg-gradient-to-b from-white/40 to-transparent blur-2xl"
              />
              <div className="relative">{children}</div>
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}

