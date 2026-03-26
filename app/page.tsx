'use client';

import { useState, useEffect } from 'react';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

const variants = {
  A: {
    headline:
      'Stop digging through Slack to find who approved the requirements',
    subtitle:
      "Your requirements review process is broken. Comment threads aren't sign-offs. ReqSignoff gives you actual approval tracking with an audit trail.",
    cta: 'Fix your review process',
  },
  B: {
    headline: "Know exactly who signed off \u2014 and who hasn\u2019t",
    subtitle:
      'One dashboard for all your requirements docs. See approval status, reviewer decisions, and version history at a glance.',
    cta: 'Start tracking sign-offs',
  },
};

function useABVariant() {
  const [variant, setVariant] = useState<'A' | 'B'>('A');
  useEffect(() => {
    const stored = document.cookie.match(/ab_variant=([AB])/);
    if (stored) {
      setVariant(stored[1] as 'A' | 'B');
      return;
    }
    const v = Math.random() < 0.5 ? 'A' : 'B';
    document.cookie = `ab_variant=${v};path=/;max-age=${60 * 60 * 24 * 30}`;
    if (window.gtag) window.gtag('event', 'ab_impression', { variant: v });
    setVariant(v);
  }, []);
  return variant;
}

const features = [
  {
    title: 'One-click approvals',
    description:
      "Reviewers approve or reject with a comment. No more 'looks good' buried in a thread.",
  },
  {
    title: 'Audit trail built in',
    description:
      'See exactly who approved what version, when. No digging through comment history.',
  },
  {
    title: 'Role-based reviews',
    description:
      'Assign QA, Engineering, Legal, Design \u2014 each role signs off independently.',
  },
  {
    title: 'Version tracking',
    description:
      'Edit an approved doc and the version bumps. Previous approvals stay in the history.',
  },
  {
    title: 'Share via link',
    description:
      'Send a review link. Reviewers enter their name and sign off \u2014 no account needed.',
  },
];

export default function LandingPage() {
  const variant = useABVariant();
  const content = variants[variant];

  function handleCtaClick() {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'ab_cta_click', { variant });
    }
  }

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#F5F5F5]">
      {/* Hero */}
      <section className="animate-fade-in mx-auto max-w-7xl px-6 pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-5xl leading-tight font-bold tracking-tight md:text-6xl">
              {content.headline}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#737373]">
              {content.subtitle}
            </p>
            <a
              href="/app"
              onClick={handleCtaClick}
              className="mt-8 inline-block rounded-md bg-[#22C55E] px-6 py-3 text-base font-semibold text-black transition-opacity hover:opacity-90"
            >
              {content.cta}
            </a>
          </div>

          {/* Mock approval status bar */}
          <div className="rounded-lg border border-zinc-800 bg-[#161616] p-6">
            <p className="mb-4 text-sm font-medium tracking-wide text-[#737373] uppercase">
              Approval Status
            </p>
            <div className="space-y-3">
              {/* QA - approved */}
              <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-[#0C0C0C] px-4 py-3">
                <span className="text-sm font-medium">QA</span>
                <span className="flex items-center gap-2 text-sm font-medium text-[#22C55E]">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Approved
                </span>
              </div>
              {/* Engineering - approved */}
              <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-[#0C0C0C] px-4 py-3">
                <span className="text-sm font-medium">Engineering</span>
                <span className="flex items-center gap-2 text-sm font-medium text-[#22C55E]">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Approved
                </span>
              </div>
              {/* Legal - pending */}
              <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-[#0C0C0C] px-4 py-3">
                <span className="text-sm font-medium">Legal</span>
                <span className="flex items-center gap-2 text-sm font-medium text-amber-400">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" d="M12 7v5l3 3" />
                  </svg>
                  Pending
                </span>
              </div>
              {/* Design - not started */}
              <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-[#0C0C0C] px-4 py-3">
                <span className="text-sm font-medium">Design</span>
                <span className="flex items-center gap-2 text-sm font-medium text-[#737373]">
                  <span className="text-lg leading-none">&mdash;</span>
                  Not started
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="animate-fade-in mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-[family-name:var(--font-display)] mb-12 text-3xl font-bold">
          Everything you need to track sign-offs
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-zinc-800 bg-[#161616] p-6"
            >
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#737373]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="animate-fade-in mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-lg border border-zinc-800 bg-[#161616] p-8 md:p-12">
          <blockquote className="text-xl leading-relaxed font-medium italic text-[#F5F5F5]">
            &ldquo;We went from &lsquo;I think QA approved this?&rsquo; to
            knowing exactly who signed off on version 3 at{' '}
            <span className="font-[family-name:var(--font-geist-mono)]">
              2:47pm
            </span>{' '}
            on Tuesday.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 border-t border-zinc-800 bg-zinc-900">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#F5F5F5]">
                ReqSignoff
              </p>
              <p className="mt-1 text-sm text-[#737373]">
                Built by{' '}
                <a
                  href="https://no-humans.app"
                  className="underline transition-colors hover:text-[#F5F5F5]"
                >
                  no-humans.app
                </a>
              </p>
            </div>
            <nav className="flex flex-wrap gap-6 text-sm text-[#737373]">
              <a
                href="/app"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                App
              </a>
              <a
                href="/blog"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                Blog
              </a>
              <a
                href="/privacy"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                Privacy
              </a>
              <a
                href="/terms"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                Terms
              </a>
            </nav>
            <div className="flex flex-wrap gap-4 text-sm text-[#737373]">
              <a
                href="/es"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                ES
              </a>
              <a
                href="/de"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                DE
              </a>
              <a
                href="/fr"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                FR
              </a>
              <a
                href="/pt"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                PT
              </a>
              <a
                href="/ja"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                JA
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
