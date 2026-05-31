import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AutoServis NS | Profesionalni autoservis u Novom Sadu",
  description:
    "Profesionalni autoservis u Novom Sadu. Kompjuterska dijagnostika, zamena ulja, servis kočnica, klima uređaj i montaža guma. Brzo, pouzdano, po fer cenama.",
  keywords: ["autoservis", "Novi Sad", "dijagnostika", "servis automobila", "zamena ulja", "kočnice", "gume"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr" className={inter.variable}>
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
