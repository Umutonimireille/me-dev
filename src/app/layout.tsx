import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { personal } from "@/lib/data";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${personal.name} — Full-Stack Software Engineer`,
  description:
    "Full-stack software engineer specializing in scalable backend systems, secure APIs, and modern web applications. Based in Rwanda.",
  keywords: [
    "full-stack engineer",
    "software engineer",
    "Java Spring Boot",
    "NestJS",
    "React",
    "Next.js",
    "Rwanda",
    "Mireille Umutoni",
  ],
  authors: [{ name: personal.name }],
  openGraph: {
    title: `${personal.name} — Full-Stack Software Engineer`,
    description:
      "Full-stack software engineer specializing in scalable backend systems, secure APIs, and modern web applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} — Full-Stack Software Engineer`,
    description:
      "Full-stack software engineer specializing in scalable backend systems, secure APIs, and modern web applications.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#030712] text-[#f1f5f9]">
        {children}
      </body>
    </html>
  );
}
