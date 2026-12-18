"use client";

import { useEffect, useState } from "react";
import { APP_DOWNLOAD_URL } from "@/lib/site";

type TocItem = {
  id: string;
  label: string;
};

export function CopyArticleLinkButton({ title }: { title?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: title ?? document.title,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled share sheet or platform rejected; fall back to copy if needed
      }
    }
    await handleCopy();
  };

  return (
    <div className="article-share-actions">
      <button type="button" className="article-copy-btn" onClick={handleShare}>
        Share
      </button>
      <button
        type="button"
        className={`article-copy-btn${copied ? " is-copied" : ""}`}
        onClick={handleCopy}
      >
        {copied ? "Copied link" : "Copy link"}
      </button>
    </div>
  );
}

export function ArticleProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setProgress(ratio);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="read-progress"
      aria-hidden="true"
      style={{ transform: `scaleX(${progress.toFixed(4)})` }}
    />
  );
}

export function ArticleStickyRail({ items }: { items: TocItem[] }) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setProgress(ratio);

      let current = items[0]?.id ?? "";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [items]);

  return (
    <aside className="article-rail" aria-label="Article navigation and EverySpend app">
      <div className="rail-section">
        <p className="rail-label">
          <span>On this page</span>
        </p>
        <div className="rail-progress-track" aria-hidden="true">
          <div
            className="rail-progress-fill"
            style={{ transform: `scaleX(${progress.toFixed(4)})` }}
          />
        </div>
        <nav className="rail-toc" aria-label="Table of contents">
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={isActive ? "is-active" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="rail-app-dock">
        <p className="rail-app-title">EverySpend for Android</p>
        <p className="rail-app-desc">
          Track everyday expenses manually or with optional on-device SMS import.
        </p>
        <a
          className="blog-button rail-download-btn"
          href={APP_DOWNLOAD_URL}
          target="_blank"
          rel="noreferrer"
        >
          Get EverySpend on Play
        </a>
      </div>
    </aside>
  );
}
