import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Serif, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const plexSerif = IBM_Plex_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-meta",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Nived Hari",
  description: "Software developer working in Rails, JavaScript, and AI tooling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plexSerif.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
          <nav className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-display text-base font-semibold">
              Nived Hari
            </Link>
            <div className="flex gap-5 font-meta text-sm text-ink-soft">
              <Link href="/experience" className="hover:text-ink hover:underline">
                Experience
              </Link>
              <Link href="/writing" className="hover:text-ink hover:underline">
                Writing
              </Link>
              <a
                href="https://github.com/n1vedhar1"
                target="_blank"
                rel="noreferrer"
                className="hover:text-ink hover:underline"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/nived-hari-b041b12ba"
                target="_blank"
                rel="noreferrer"
                className="hover:text-ink hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
