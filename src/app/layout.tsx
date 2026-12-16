import type { Metadata, Viewport } from "next";
import { Crimson_Pro, Inter, Montserrat } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import RevealInit from "@/components/RevealInit";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollFx from "@/components/ScrollFx";
import { SITE_URL } from "@/config/site";
import { pageMeta } from "@/config/seo";

const crimson = Crimson_Pro({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-crimson",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["600"],
  display: "swap",
  variable: "--font-montserrat",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta(
    "Elektrikár Bratislava – Iskrivo | Elektroinštalácie, revízie, NONSTOP",
    "Elektrikár v Bratislave a okolí do 40 km. Elektroinštalácie, revízie, osvetlenie, smart home a havarijná služba NONSTOP s výjazdom do 60 minút.",
    "/",
  ),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0E0E0E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="sk"
      className={`${crimson.variable} ${montserrat.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <TopBar />
        <Header />
        <main className="page">
          {children}
          <FinalCta />
        </main>
        <Footer />
        <MobileBar />
        <RevealInit />
        <SmoothScroll />
        <ScrollFx />
      </body>
    </html>
  );
}
