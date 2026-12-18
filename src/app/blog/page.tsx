import type { Metadata } from "next";
import Link from "next/link";
import { BlogDirectory } from "@/components/BlogDirectory";
import { BlogShell } from "@/components/BlogShell";
import { BLOG_POSTS } from "@/lib/blog";
import { APP_DOWNLOAD_URL, assetUrl, SITE_NAME, SITE_URL } from "@/lib/site";

const BLOG_SHARE_IMAGE = `${SITE_URL}${assetUrl("/images/blog/og/blog-index.jpg")}`;

export const metadata: Metadata = {
  title: "Money Saving, Investing & Private Expense Tracking Guides",
  description:
    "Practical guides on stealth wealth, saving money every month, behavioral investing mistakes, compound interest, index funds, emergency reserves, and tracking expenses on Android without bank logins.",
  keywords: [
    "money saving blog",
    "investing for beginners",
    "stealth wealth habits",
    "how to save money every month",
    "expense tracker android without bank login",
    "behavioral investing mistakes",
    "index funds vs stock picking",
    "emergency fund guide",
    "debt snowball vs avalanche",
    "hours of life spending rule",
    "EverySpend",
  ],
  alternates: {
    canonical: "/blog/",
    types: {
      "application/rss+xml": `${SITE_URL}/blog/rss.xml`,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: `${SITE_URL}/blog/`,
    title: `Money Saving & Investing Guides — ${SITE_NAME}`,
    description:
      "Practical guides on stealth wealth, saving money every month, index fund investing, behavioral traps, and private Android expense tracking.",
    images: [
      {
        url: BLOG_SHARE_IMAGE,
        secureUrl: BLOG_SHARE_IMAGE,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "EverySpend Journal — Quiet habits for saving, investing and everyday clarity",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Money Saving & Investing Guides — ${SITE_NAME}`,
    description:
      "Practical guides on stealth wealth, saving money every month, index fund investing, behavioral traps, and private Android expense tracking.",
    images: [
      {
        url: BLOG_SHARE_IMAGE,
        alt: "EverySpend Journal — Quiet habits for saving, investing and everyday clarity",
      },
    ],
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/blog/`,
          },
        ],
      },
      {
        "@type": "Blog",
        name: `${SITE_NAME} Journal`,
        url: `${SITE_URL}/blog/`,
        description:
          "Practical guides on stealth wealth, saving money, budgeting, debt payoff, behavioral finance, compound investing, and local-first Android expense tracking.",
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "ItemList",
        name: `${SITE_NAME} Money Saving & Investing Guides`,
        itemListElement: BLOG_POSTS.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/blog/${post.slug}/`,
          name: post.title,
        })),
      },
    ],
  };

  return (
    <BlogShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main" className="blog-main">
        <section className="blog-intro">
          <p className="blog-eyebrow">EverySpend Journal · Money Saving &amp; Investing</p>
          <h1>
            Quiet habits for <strong>saving</strong> and compounding.
          </h1>
          <p className="blog-subtitle">
            Practical guides on stealth wealth, saving money every month, sizing emergency reserves,
            low-cost index funds, behavioral traps, and private expense tracking on Android.
          </p>
        </section>

        <BlogDirectory />

        <section className="blog-app-band" aria-label="EverySpend Android app">
          <div>
            <h2>
              Keep your daily spending <strong>lighter.</strong>
            </h2>
            <p>
              Track everyday expenses manually or enable optional on-device SMS import on Android.
              Local-first records with zero account wall to begin.
            </p>
          </div>
          <div className="blog-app-actions">
            <a
              className="blog-button"
              href={APP_DOWNLOAD_URL}
              target="_blank"
              rel="noreferrer"
            >
              Download EverySpend on Google Play
            </a>
            <div className="blog-app-links">
              <Link href="/privacy">On-device privacy</Link>
              <Link href="/">App overview</Link>
              <a href={assetUrl("/blog/rss.xml")}>RSS feed</a>
            </div>
          </div>
        </section>
      </main>
    </BlogShell>
  );
}
