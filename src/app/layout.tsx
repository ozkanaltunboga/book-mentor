import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "BookMentor",
  description: "Kitabını ölçülebilir bir öğrenme yolculuğuna dönüştür.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${inter.variable} ${newsreader.variable}`}>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="BookMentor ana sayfa">
            <span aria-hidden="true">BM</span>
            BookMentor
          </Link>
          <p>Kitabı bitirmek değil, gerçekten öğrenmek.</p>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
