import type { Metadata } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "FitApp — The All-in-One Platform for Personal Trainers",
  description: "Schedule clients, track progress, and build your fitness empire. The all-in-one platform for personal trainers.",
  keywords: ["personal trainer", "fitness app", "client management", "workout tracking", "scheduling"],
  openGraph: {
    title: "FitApp — The All-in-One Platform for Personal Trainers",
    description: "Schedule clients, track progress, and build your fitness empire.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${bebasNeue.variable} ${outfit.variable}`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
