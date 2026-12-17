import type { Metadata } from "next";
import { Syne, Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
});

export const metadata: Metadata = {
  title: "JUBAYER XUBO — Interactive 3D & Full-Stack Creative Studio",
  description:
    "Md. Jubayer Islam (JUBAYER XUBO) — MERN Stack, Next.js, Three.js & WebGL Interactive Digital Experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${hindSiliguri.variable} dark scroll-smooth`}
    >
      <body className="bg-[#03040b] text-slate-100 antialiased selection:bg-cyan-400/30 selection:text-cyan-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}