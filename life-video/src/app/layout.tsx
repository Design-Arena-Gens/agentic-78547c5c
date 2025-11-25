import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Living Tapestry — A Video About Life",
  description:
    "A cinematic web experience that paints the arc of a human lifetime across four evocative scenes. Record and download the animation as a video.",
  openGraph: {
    title: "Living Tapestry — A Video About Life",
    description:
      "Watch childhood wonder, courageous becoming, meaningful contribution, and reflective legacy unfold in a single animated journey.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Living Tapestry — A Video About Life",
    description:
      "Recordable, expressive animation that captures the essence of a lifetime.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
