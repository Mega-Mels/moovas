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
  title: "Moovas Media | Creative Media & Smart Digital Solutions",
  description: "Eswatini's premier agency fusing cinematic storytelling with digital infrastructure. Specializing in Access Control, Videography, and Intelligent Systems.",
  icons: { icon: "/favicon.ico" },
  // OpenGraph makes your link look professional on social media
  openGraph: {
    title: "Moovas Media",
    description: "Creative Media & Smart Digital Solutions in Eswatini.",
    url: "https://moovasmedia.com", // Replace with your actual domain
    siteName: "Moovas Media",
    images: [
      {
        url: "/images/hero/hero-main.jpg", // The image people see when you share the link
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_SZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          antialiased 
          bg-[#050505] 
          text-zinc-300 
          selection:bg-zinc-500/30
        `}
      >
        {children}
      </body>
    </html>
  );
}