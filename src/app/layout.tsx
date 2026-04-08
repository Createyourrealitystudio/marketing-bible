import type { Metadata } from "next";
import { Playfair_Display, Source_Serif_4, DM_Sans } from "next/font/google";
import { ProgressProvider } from "@/components/ProgressProvider";
import { AppShell } from "@/components/AppShell";
import { getPartMeta } from "@/lib/content";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Marketing Bible",
  description:
    "The most comprehensive, most actionable marketing reference ever assembled. 20 parts covering every principle, framework, and strategy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const parts = getPartMeta();

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sourceSerif.variable} ${dmSans.variable}`}
    >
      <head>
        <style>{`
          :root {
            --font-display: ${playfair.style.fontFamily}, Georgia, serif;
            --font-body: ${sourceSerif.style.fontFamily}, Georgia, serif;
            --font-ui: ${dmSans.style.fontFamily}, system-ui, sans-serif;
          }
        `}</style>
      </head>
      <body className="antialiased">
        <ProgressProvider>
          <AppShell parts={parts}>{children}</AppShell>
        </ProgressProvider>
      </body>
    </html>
  );
}
