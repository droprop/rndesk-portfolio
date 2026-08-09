import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rndesk.com"),
  title: {
    default: "RN Desk — R.N. / Software Engineer",
    template: "%s | RN Desk",
  },
  description:
    "ソフトウェアエンジニア R.N. の個人サイト。個人で作ったものと、そのとき使った技術をまとめています。",
  applicationName: "RN Desk",
  authors: [{ name: "R.N.", url: "https://rndesk.com" }],
  creator: "R.N.",
  alternates: { canonical: "/" },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "RN Desk — R.N. / Software Engineer",
    description: "個人で作ったものと、そのとき使った技術をまとめています。",
    url: "/",
    siteName: "RN Desk",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/og-rndesk-v3.png",
        width: 1200,
        height: 630,
        alt: "RN Desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RN Desk — R.N. / Software Engineer",
    description: "個人で作ったものと、そのとき使った技術をまとめています。",
    images: ["/og-rndesk-v3.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.svg",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f3f1ea",
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "RN Desk",
  url: "https://rndesk.com/",
  inLanguage: "ja",
  mainEntity: {
    "@type": "Person",
    name: "R.N.",
    url: "https://rndesk.com/",
    jobTitle: "Software Engineer",
    sameAs: [
      "https://www.linkedin.com/in/ryonishizaki/",
      "https://github.com/droprop",
    ],
  },
} as const;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* App Routerのルートレイアウトなので全ページに適用される。
            no-page-custom-fontはPages Routerの`_document.js`向けのルール。 */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          precedence="high"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+JP:wght@400;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
