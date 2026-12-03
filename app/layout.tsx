import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Calligraphic roundhand for titles and names
const script = localFont({
  src: "./fonts/pinyon-script-latin-400-normal.woff2",
  variable: "--font-script",
  display: "swap",
});

// Body text: a delicate old-style Garamond with a true calligraphic italic
const body = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-body",
  display: "swap",
});

// Inscriptional capitals for small labels
const caps = localFont({
  src: [
    { path: "./fonts/cinzel-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/cinzel-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-caps",
  display: "swap",
});

// Swash capitals for running heads and chapter labels
const deco = localFont({
  src: [
    { path: "./fonts/cinzel-decorative-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/cinzel-decorative-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-deco",
  display: "swap",
});

// Seventeenth-century Fell types for the engraved cover and folios
const fell = localFont({
  src: [
    { path: "./fonts/im-fell-english-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/im-fell-english-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-fell",
  display: "swap",
});
const fellSC = localFont({
  src: "./fonts/im-fell-english-sc-latin-400-normal.woff2",
  variable: "--font-fellsc",
  display: "swap",
});

// Pen-written hand for the cover tagline
const hand = localFont({
  src: "./fonts/cedarville-cursive-latin-400-normal.woff2",
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://feliciavale.vercel.app"),
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Felicia Valerin — A Storybook Portfolio",
    title: "Felicia Valerin — Backend & Full-Stack Developer",
    description: "A storybook portfolio: experience, selected works and CV of Felicia Valerin.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Felicia Valerin — A Storybook Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Felicia Valerin — Backend & Full-Stack Developer",
    description: "A storybook portfolio: experience, selected works and CV of Felicia Valerin.",
    images: ["/og.png"],
  },
  title: "Felicia Valerin — A Storybook Portfolio",
  description:
    "Felicia Valerin — Backend & Full-Stack Developer. A portfolio bound as a fairy-tale storybook: experience, selected works, CV, education and skills.",
  icons: {
    icon:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='10' fill='%238f5d5a'/%3E%3Ctext x='32' y='46' font-family='Georgia,serif' font-style='italic' font-size='38' text-anchor='middle' fill='%23e2d2bd'%3EF%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#4e3a2a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${script.variable} ${body.variable} ${caps.variable} ${deco.variable} ${fell.variable} ${fellSC.variable} ${hand.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
