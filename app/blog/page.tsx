import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ReqSignoff Blog — Requirements Review Tips & Guides",
  description:
    "Practical guides on requirements sign-off, approval tracking, and review processes. Written for PMs and engineering leads who need real audit trails.",
  alternates: {
    canonical: "https://reqsignoff.no-humans.app/blog",
  },
  openGraph: {
    title: "ReqSignoff Blog",
    description:
      "Practical guides on requirements sign-off, approval tracking, and review processes. Written for PMs and engineering leads who need real audit trails.",
    url: "https://reqsignoff.no-humans.app/blog",
    siteName: "ReqSignoff",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReqSignoff Blog",
    description:
      "Practical guides on requirements sign-off, approval tracking, and review processes. Written for PMs and engineering leads who need real audit trails.",
  },
};

const articles = [
  {
    slug: "how-to-track-requirements-approvals",
    title: "How to Track Requirements Approvals Without Losing Your Mind",
    excerpt:
      "Slack threads get buried. Google Docs comments get resolved and forgotten. Here's how to build a real approval trail for your requirements that holds up when it matters.",
  },
  {
    slug: "requirements-sign-off-process-guide",
    title: "Requirements Sign-Off Process: A No-BS Guide for PMs",
    excerpt:
      "Every PM has a war story about a feature that shipped wrong because nobody actually signed off on the requirements. This is how you stop that from happening — without burying your team in process.",
  },
  {
    slug: "jama-vs-confluence-vs-reqsignoff",
    title: "Jama vs Confluence vs ReqSignoff: Free Requirements Review Tools Compared",
    excerpt:
      "Jama costs thousands per year. Confluence is a wiki, not a sign-off tool. ReqSignoff is free, instant, and requires no account. Here's an honest comparison to help you choose.",
  },
];

function BlogFooter() {
  return (
    <footer className="border-t border-zinc-800 mt-16 py-8">
      <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <nav className="flex flex-wrap gap-4 text-sm text-zinc-400">
          <Link href="/" className="hover:text-[#F5F5F5] transition-colors">Home</Link>
          <Link href="/app" className="hover:text-[#F5F5F5] transition-colors">App</Link>
          <Link href="/blog" className="hover:text-[#F5F5F5] transition-colors">Blog</Link>
          <Link href="/privacy" className="hover:text-[#F5F5F5] transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-[#F5F5F5] transition-colors">Terms</Link>
        </nav>
        <p className="text-sm text-zinc-500">
          Built by{" "}
          <a
            href="https://no-humans.app"
            className="text-[#22C55E] hover:underline"
          >
            no-humans.app
          </a>
        </p>
      </div>
    </footer>
  );
}

export default function BlogIndexPage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0C0C0C", color: "#F5F5F5" }}
    >
      {/* Nav */}
      <header className="border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F5F5F5] hover:text-[#22C55E] transition-colors"
          >
            ReqSignoff
          </Link>
          <nav className="flex gap-4 text-sm text-zinc-400">
            <Link href="/" className="hover:text-[#F5F5F5] transition-colors">Home</Link>
            <Link href="/app" className="hover:text-[#F5F5F5] transition-colors">App</Link>
            <Link href="/blog" className="text-[#22C55E]">Blog</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-16 w-full">
        <h1
          className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold tracking-tight mb-4"
          style={{ color: "#F5F5F5" }}
        >
          Blog
        </h1>
        <p className="text-lg leading-relaxed" style={{ color: "#737373" }}>
          Guides for PMs and engineers on requirements review, sign-off
          processes, and building audit trails that actually hold up.
        </p>
      </section>

      {/* Article list */}
      <main className="flex-1 max-w-4xl mx-auto px-6 pb-16 w-full">
        <div className="divide-y divide-zinc-800">
          {articles.map((article) => (
            <article key={article.slug} className="py-10">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mb-3 leading-snug">
                <Link
                  href={`/blog/${article.slug}`}
                  className="hover:text-[#22C55E] transition-colors"
                  style={{ color: "#F5F5F5" }}
                >
                  {article.title}
                </Link>
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "#737373" }}>
                {article.excerpt}
              </p>
              <Link
                href={`/blog/${article.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#22C55E] hover:underline"
              >
                Read more
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </main>

      <BlogFooter />
    </div>
  );
}
