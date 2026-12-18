import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";

export type SupportRoute = "/blog" | "/privacy" | "/terms" | "/contact" | "/delete-account";

const SUPPORT_NAV: { href: SupportRoute; label: string }[] = [
  { href: "/blog", label: "Blog" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
  { href: "/delete-account", label: "Delete Account" },
];

type SupportShellProps = {
  currentPath: SupportRoute;
  eyebrow: string;
  title: string;
  description: string;
  meta?: string;
  children: React.ReactNode;
};

export function SupportShell({
  currentPath,
  eyebrow,
  title,
  description,
  meta,
  children,
}: SupportShellProps) {
  return (
    <>
      <main id="main-content" className="document-page support-page">
        <div className="document-topbar">
          <Link
            className="support-brand support-brand-icon"
            href="/"
            aria-label="Back to EverySpend"
            title="Back to EverySpend"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          <nav className="support-nav" aria-label="Support navigation">
            {SUPPORT_NAV.map((item) => {
              const isActive = item.href === currentPath;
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

        <header className="support-hero">
          <span className="document-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="support-hero-desc">{description}</p>
          {meta ? <span className="document-meta">{meta}</span> : null}
        </header>

        {children}
      </main>
      <Footer />
    </>
  );
}
