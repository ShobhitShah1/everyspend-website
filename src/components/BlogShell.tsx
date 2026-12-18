import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";

const BLOG_TOP_NAV = [
  { href: "/blog", label: "Blog" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
  { href: "/delete-account", label: "Delete Account" },
] as const;

export function BlogShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="blog-shell-wrap">
        <div className="document-topbar">
          <Link
            className="support-brand support-brand-icon"
            href="/"
            aria-label="Back to EverySpend"
            title="Back to EverySpend"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          <nav className="support-nav" aria-label="Main navigation">
            {BLOG_TOP_NAV.map((item) => {
              const isActive = item.href === "/blog";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={isActive ? "is-active" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {children}
      </div>
      <Footer />
    </>
  );
}
