import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "MASTERY — Personal Life Mastery & Training Academy",
  description: "A personal university for intelligence, discipline, fitness, creativity and life skills.",
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-950 antialiased">{children}</body>
    </html>
  );
}
