import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Dylan Tombs",
    template: "%s | Dylan Tombs",
  },
  description:
    "CS & Maths student at the University of Bath. Software engineer building distributed systems and AI tooling.",
  keywords: ["Dylan Tombs", "software engineer", "University of Bath", "CS", "mathematics"],
  authors: [{ name: "Dylan Tombs" }],
  creator: "Dylan Tombs",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Dylan Tombs",
    title: "Dylan Tombs",
    description:
      "CS & Maths student at the University of Bath. Software engineer building distributed systems and AI tooling.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dylan Tombs",
    description:
      "CS & Maths student at the University of Bath. Software engineer building distributed systems and AI tooling.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#faf9f5",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <div style={{ overflowX: "hidden" }}>{children}</div>
      </body>
    </html>
  );
}
