import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {
  assetUrl,
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

const bodyFont = localFont({
  src: "../../public/fonts/AlbertSans.ttf",
  display: "swap",
  weight: "100 900",
  variable: "--font-body",
});

const displayFont = localFont({ src: "../../public/fonts/Gelasio-Regular.ttf", display: "swap", variable: "--font-editorial" });

const HOME_OG_IMAGE = `${SITE_URL}${assetUrl(DEFAULT_OG_IMAGE)}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  manifest: assetUrl("/manifest.webmanifest"),
  icons: {
    icon: [
      { url: assetUrl("/icons/favicon-16.png"), sizes: "16x16", type: "image/png" },
      { url: assetUrl("/icons/favicon-32.png"), sizes: "32x32", type: "image/png" },
      { url: assetUrl("/icons/favicon-48.png"), sizes: "48x48", type: "image/png" },
      { url: assetUrl("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
    ],
    shortcut: assetUrl("/icons/favicon-32.png"),
    apple: [
      {
        url: assetUrl("/icons/apple-touch-icon.png"),
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${SITE_URL}/blog/rss.xml`,
    },
  },
  keywords: [
    "EverySpend",
    "expense tracker",
    "Android expense tracker",
    "money saving app",
    "personal finance tracker",
    "expense tracker without bank login",
    "private budget app android",
    "manual expense entry",
    "optional SMS import",
    "automatic SMS expense tracker",
    "stealth wealth and saving guides",
    "index fund investing guides",
  ],
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: HOME_OG_IMAGE,
        secureUrl: HOME_OG_IMAGE,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "EverySpend — Your spending, balances and savings in one calm place",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: HOME_OG_IMAGE,
        alt: "EverySpend — Your spending, balances and savings in one calm place",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#08090A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={bodyFont.variable + " " + displayFont.variable}>
        {children}
      </body>
    </html>
  );
}
