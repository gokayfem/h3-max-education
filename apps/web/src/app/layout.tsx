import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Bundle the Latin variable fonts from the lockfile so builds work offline.
const geistSans = localFont({
  variable: "--font-geist-sans",
  weight: "100 900",
  src: [
    {
      path: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
      style: "normal",
    },
  ],
});

const geistMono = localFont({
  variable: "--font-geist-mono",
  weight: "100 900",
  src: [
    {
      path: "../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
      style: "normal",
    },
  ],
});

const playfair = localFont({
  variable: "--font-newsreader",
  weight: "400 900",
  src: [
    {
      path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2",
      style: "italic",
    },
  ],
});

const fredoka = localFont({
  variable: "--font-fredoka",
  weight: "300 700",
  src: [
    {
      path: "../../node_modules/@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2",
      style: "normal",
    },
  ],
});

const fraunces = localFont({
  variable: "--font-fraunces",
  weight: "100 900",
  src: [
    {
      path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2",
      style: "italic",
    },
  ],
});

const nunito = localFont({
  variable: "--font-nunito",
  weight: "200 1000",
  src: [
    {
      path: "../../node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: {
    default: "H3 Max Realtime Education — an interactive science companion",
    template: "%s · H3 Max Realtime Education",
  },
  description:
    "A conversational science companion for learners aged 13–18. Ask questions out loud, interrupt at any time, and explore physics, chemistry, biology, astronomy, earth and environmental science with live visuals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${fredoka.variable} ${fraunces.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
