import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Background from "@/components/shared/Background";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Utech | Software Developer",
    template: "%s | Utech",
  },
  description:
    "Oscar Dziedzorm (Utech) builds practical web applications and explores software systems, Linux, networking, and security.",
  keywords: [
    "Utech",
    "Oscar Dziedzorm",
    "Software Developer",
    "Web Applications",
    "Next.js",
    "React",
    "TypeScript",
    "PHP",
    "MariaDB",
    "Python",
    "Linux",
    "Ghana Developer",
  ],
  authors: [{ name: "Oscar Dziedzorm" }],
  creator: "Utech",
  metadataBase: new URL("https://utech-portfolio.vercel.app"),
  openGraph: {
    title: "Utech | Software Developer",
    description:
      "Practical web applications, systems exploration, and continuous learning.",
    url: "https://utech-portfolio.vercel.app",
    siteName: "Utech Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Utech Portfolio",
      },
    ],
    locale: "en_GH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Utech | Software Developer",
    description:
      "Web applications, systems exploration, and continuous learning.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Background />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
