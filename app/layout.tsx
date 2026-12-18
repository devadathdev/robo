import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RoboBuddy | One Intelligent Companion. Multiple Possibilities.",
    template: "%s | RoboBuddy",
  },
  description:
    "RoboBuddy builds approachable AI-powered robotic companions for homes, children's learning, modern workplaces, and educational institutions in India.",
  keywords: [
    "RoboBuddy robot",
    "AI companion robot",
    "Educational robotics",
    "Personal AI assistant robot",
    "Workplace assistant robot",
    "Robotics for education",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "RoboBuddy",
    title: "RoboBuddy | One Intelligent Companion. Multiple Possibilities.",
    description:
      "Explore RoboBuddy Personal, Kids, Work, and Edu — intelligent robotic companions under active engineering in India.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen bg-brand-bg font-sans text-brand-ink antialiased">
        {children}
      </body>
    </html>
  );
}
