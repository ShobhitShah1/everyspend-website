import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArticleProgressBar,
  ArticleStickyRail,
  CopyArticleLinkButton,
} from "@/components/BlogArticleClient";
import { BlogShell } from "@/components/BlogShell";
import { BLOG_POSTS, getAdjacentPosts, getBlogPost } from "@/lib/blog";
import { APP_DOWNLOAD_URL, assetUrl, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return { title: "Guide Not Found" };
  }
  const shareImageUrl = `${SITE_URL}${assetUrl(post.ogImage)}`;
  return {
    title: post.seoTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      url: `${SITE_URL}/blog/${post.slug}/`,
      title: post.seoTitle,
      description: post.metaDescription,
      publishedTime: post.publishedAt,
      images: [
        {
          url: shareImageUrl,
          secureUrl: shareImageUrl,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.metaDescription,
      images: [
        {
          url: shareImageUrl,
          alt: post.title,
        },
      ],
    },
  };
}

function renderHeadingAccent(title: string, emphasis?: string) {
  if (!emphasis) return title;
  const idx = title.toLowerCase().indexOf(emphasis.toLowerCase());
  if (idx === -1) return title;
  return (
    <>
      {title.slice(0, idx)}
      <strong>{title.slice(idx, idx + emphasis.length)}</strong>
      {title.slice(idx + emphasis.length)}
    </>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentPosts(post.slug);
  const relatedPosts = post.relatedSlugs
    .map((relatedSlug) => getBlogPost(relatedSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const tocItems = [
    ...post.sections.map((section) => ({
      id: section.id,
      label: section.heading,
    })),
    { id: "get-android", label: "EverySpend for Android" },
  ];

  const wordCount = post.sections.reduce(
    (sum, section) =>
      sum +
      section.paragraphs.join(" ").split(/\s+/).length +
      (section.list?.items.map((item) => `${item.lead ?? ""} ${item.text}`).join(" ").split(/\s+/).length ?? 0),
    post.standfirst.split(/\s+/).length,
  );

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
          {
            "@type": "ListItem",
            position: 3,
            name: post.category,
            item: `${SITE_URL}/blog/${post.slug}/`,
          },
        ],
      },
      {
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription,
        articleSection: post.category,
        keywords: post.keywords.join(", "),
        wordCount,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}/`,
        image: `${SITE_URL}${assetUrl(post.ogImage)}`,
        author: {
          "@type": "Organization",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <BlogShell>
      <ArticleProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="main" className="article-wrap">
        <div className="article-topbar">
          <div className="article-topbar-left">
            <Link className="article-back" href="/blog">
              All guides
            </Link>
            <span className="article-crumb">{post.category}</span>
          </div>
          <div className="article-topbar-right">
            <CopyArticleLinkButton title={post.title} />
          </div>
        </div>

        <header className="article-header">
          <p className="blog-meta">
            <span>{post.category}</span>
            <span>{post.readTime}</span>
            <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
          </p>
          <h1>{renderHeadingAccent(post.title, post.titleEmphasis)}</h1>
          <p className="article-standfirst">{post.standfirst}</p>
        </header>

        <figure className="article-hero">
          <div className="article-hero-frame">
            <Image
              src={assetUrl(post.coverImage)}
              width={post.coverWidth}
              height={post.coverHeight}
              sizes="(max-width: 1060px) 100vw, 1060px"
              alt={post.coverAlt}
              priority
            />
          </div>
          <figcaption>
            <span>{post.figureCaption}</span>
          </figcaption>
        </figure>

        <div className="article-workspace">
          <div className="article-body">
            <details className="article-mobile-toc">
              <summary>In this guide</summary>
              <nav aria-label="Jump to section">
                {tocItems.map((item) => (
                  <a key={item.id} href={`#${item.id}`}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </details>

            <aside className="article-brief" aria-label={post.briefTitle}>
              <p className="article-brief-label">{post.briefTitle}</p>
              <ul>
                {post.briefPoints.map((point) => (
                  <li key={point.lead}>
                    <strong>{point.lead}</strong> {point.text}
                  </li>
                ))}
              </ul>
            </aside>

            {post.sections.map((section) => (
              <section key={section.id} id={section.id} className="article-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}

                {section.list ? (
                  section.list.ordered ? (
                    <ol>
                      {section.list.items.map((item, idx) => (
                        <li key={idx}>
                          {item.lead ? <strong>{item.lead} </strong> : null}
                          {item.text}
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <ul>
                      {section.list.items.map((item, idx) => (
                        <li key={idx}>
                          {item.lead ? <strong>{item.lead} </strong> : null}
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  )
                ) : null}

                {section.table ? (
                  <div className="blog-table-wrap">
                    <table className="blog-table">
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {row.map((cell, cellIdx) => (
                              <td key={cellIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}

                {section.callout ? (
                  <div className="article-callout">
                    <p>
                      <strong>{section.callout.lead}</strong> {section.callout.text}
                    </p>
                  </div>
                ) : null}

                {section.link ? (
                  <p className="article-inline-nav">
                    <Link href={section.link.href}>{section.link.label}</Link>
                  </p>
                ) : null}
              </section>
            ))}

            <section
              className="article-android-band"
              id="get-android"
              aria-label="Download EverySpend for Android"
            >
              <div className="article-android-copy">
                <p className="article-android-kicker">Everyday Money Clarity</p>
                <h2>
                  Track spending without the <strong>noise.</strong>
                </h2>
                <p>
                  EverySpend keeps manual expenses, accounts, and savings plans together in one calm
                  Android app—with optional on-device SMS import you review before saving.
                </p>
                <ul className="article-android-facts">
                  <li>Manual entry anytime</li>
                  <li>Optional on-device SMS import</li>
                  <li>Local-first records</li>
                </ul>
                <div className="article-android-actions">
                  <a
                    className="blog-button"
                    href={APP_DOWNLOAD_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Download EverySpend for Android
                  </a>
                  <Link className="blog-read-link" href="/privacy">
                    Privacy architecture
                  </Link>
                </div>
              </div>
            </section>

            <section className="article-faq" aria-label="Frequently asked questions">
              <h2>Frequently asked questions</h2>
              {post.faqs.map((faq, idx) => (
                <details key={faq.question} open={idx === 0}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </section>

            {relatedPosts.length > 0 ? (
              <section className="article-related" aria-label="Related guides">
                <p className="article-related-label">Keep reading</p>
                <div className="article-related-grid">
                  {relatedPosts.map((related) => (
                    <Link
                      key={related.slug}
                      className="article-related-link"
                      href={`/blog/${related.slug}`}
                    >
                      <small>{related.category}</small>
                      <span>{related.title}</span>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            <nav className="article-next" aria-label="More guides">
              {prev ? (
                <Link
                  className="article-next-link article-next-prev"
                  href={`/blog/${prev.slug}`}
                >
                  <small>Previous guide</small>
                  <span>{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  className="article-next-link article-next-fwd"
                  href={`/blog/${next.slug}`}
                >
                  <small>Next guide</small>
                  <span>{next.title}</span>
                </Link>
              ) : null}
            </nav>
          </div>

          <ArticleStickyRail items={tocItems} />
        </div>
      </main>
    </BlogShell>
  );
}
