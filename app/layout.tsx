import type { Metadata } from "next";
import { Space_Mono, Quicksand, Archivo_Black } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-space-mono",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const archivoBLack = Archivo_Black({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-archivo-black",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio — Software Engineer & Cybersecurity",
  description:
    "Software engineer pursuing a Master's in Cybersecurity. Digital artist. Speaks 3.5 languages.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceMono.variable} ${quicksand.variable} ${archivoBLack.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
