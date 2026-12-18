"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BLOG_POSTS,
  BLOG_TOPIC_FILTERS,
  type BlogPost,
  type BlogTopic,
} from "@/lib/blog";
import { assetUrl } from "@/lib/site";

function renderTitleWithEmphasis(title: string, emphasis?: string) {
  if (!emphasis) return title;
  const idx = title.toLowerCase().indexOf(emphasis.toLowerCase());
  if (idx === -1) return title;
  const before = title.slice(0, idx);
  const match = title.slice(idx, idx + emphasis.length);
  const after = title.slice(idx + emphasis.length);
  return (
    <>
      {before}
      <strong>{match}</strong>
      {after}
    </>
  );
}

export function BlogDirectory() {
  const [activeTopic, setActiveTopic] = useState<"all" | BlogTopic>("all");
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const leadPost = useMemo(
    () => BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0],
    [],
  );

  const normalizedQuery = query.trim().toLowerCase();
  const isFiltered = activeTopic !== "all" || normalizedQuery.length > 0;

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post: BlogPost) => {
      if (activeTopic !== "all" && post.topic !== activeTopic) return false;
      if (!isFiltered && post.slug === leadPost.slug) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        post.title,
        post.excerpt,
        post.category,
        post.keywords.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeTopic, isFiltered, leadPost.slug, normalizedQuery]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activeFilterLabel = useMemo(() => {
    const match = BLOG_TOPIC_FILTERS.find((item) => item.id === activeTopic);
    return match?.label ?? "All guides";
  }, [activeTopic]);

  const statusText = useMemo(() => {
    if (filteredPosts.length === 0) return "No matching guides";
    if (!isFiltered) return "Money saving, investing & expense tracking";
    return activeTopic === "all" ? "Filtered guides" : activeFilterLabel;
  }, [activeFilterLabel, activeTopic, filteredPosts.length, isFiltered]);

  const resetFilters = () => {
    setActiveTopic("all");
    setQuery("");
  };

  return (
    <>
      {!isFiltered ? (
        <article className="blog-lead">
          <Link className="blog-cover" href={`/blog/${leadPost.slug}`}>
            <Image
              src={assetUrl(leadPost.coverImage)}
              width={leadPost.coverWidth}
              height={leadPost.coverHeight}
              sizes="(max-width: 900px) 100vw, 60vw"
              alt={leadPost.coverAlt}
              priority
            />
          </Link>
          <div>
            <p className="blog-meta">
              <span>{leadPost.category}</span>
              <span>{leadPost.readTime}</span>
              <time dateTime={leadPost.publishedAt}>{leadPost.publishedLabel}</time>
            </p>
            <h2>
              <Link href={`/blog/${leadPost.slug}`}>
                {renderTitleWithEmphasis(leadPost.title, leadPost.titleEmphasis)}
              </Link>
            </h2>
            <p>{leadPost.excerpt}</p>
            <Link className="blog-read-link" href={`/blog/${leadPost.slug}`}>
              Read guide
            </Link>
          </div>
        </article>
      ) : null}

      <div className="blog-controls">
        <div className="blog-search-row">
          <div className="blog-search-field">
            <input
              ref={inputRef}
              type="search"
              id="blog-search"
              className="blog-search-input"
              placeholder="Search saving, index funds, Android tracking, debt…"
              aria-label="Search blog guides"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query ? (
              <button
                type="button"
                className="blog-search-clear"
                onClick={() => setQuery("")}
              >
                Clear
              </button>
            ) : (
              <span className="blog-search-hint" aria-hidden="true">
                /
              </span>
            )}
          </div>
          <p className="blog-search-status" aria-live="polite">
            {statusText}
          </p>
        </div>

        <div className="blog-filters" role="group" aria-label="Filter guides by topic">
          {BLOG_TOPIC_FILTERS.map((filter) => {
            const pressed = activeTopic === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className="blog-filter"
                aria-pressed={pressed}
                onClick={() => setActiveTopic(filter.id)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <section className="blog-grid" aria-label="Money saving and investing guides">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="blog-entry">
              <Link className="blog-cover" href={`/blog/${post.slug}`}>
                <Image
                  src={assetUrl(post.coverImage)}
                  width={post.coverWidth}
                  height={post.coverHeight}
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                  alt={post.coverAlt}
                />
              </Link>
              <p className="blog-meta">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
                <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
              </p>
              <h3>
                <Link href={`/blog/${post.slug}`}>
                  {renderTitleWithEmphasis(post.title, post.titleEmphasis)}
                </Link>
              </h3>
              <p>{post.excerpt}</p>
              <Link className="blog-read-link" href={`/blog/${post.slug}`}>
                Read guide
              </Link>
            </article>
          ))}
        </section>
      ) : (
        <div className="blog-search-empty">
          <p>No guides matched &ldquo;{query.trim()}&rdquo; in this category.</p>
          <button type="button" className="blog-filter" onClick={resetFilters}>
            Show all guides
          </button>
        </div>
      )}
    </>
  );
}
