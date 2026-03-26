import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Privacy Policy — ReqSignoff',
  description:
    'ReqSignoff privacy policy. No server-side data collection. All your data stays in your browser via localStorage. Google Analytics used for anonymous usage statistics only.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0C0C0C', color: '#F5F5F5' }}>
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-16">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm mb-10 transition-colors text-zinc-500 hover:text-zinc-100"
        >
          ← Back to home
        </a>

        <h1
          className="text-4xl font-bold mb-4 font-[family-name:var(--font-display)]"
          style={{ color: '#F5F5F5' }}
        >
          Privacy Policy
        </h1>
        <p className="text-sm mb-12" style={{ color: '#737373' }}>
          Last updated: March 26, 2026
        </p>

        <div className="space-y-10 text-base leading-relaxed font-[family-name:var(--font-sans)]" style={{ color: '#F5F5F5' }}>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Overview
            </h2>
            <p style={{ color: '#737373' }}>
              ReqSignoff is built with your privacy as a first principle. We do not collect, store,
              or process any of your personal data or project data on our servers. Everything you
              create in ReqSignoff stays on your device.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Data Storage
            </h2>
            <p style={{ color: '#737373' }}>
              All data you enter into ReqSignoff — including requirements documents, reviewer names,
              sign-off statuses, comments, and audit trails — is stored exclusively in your
              browser&apos;s <code className="px-1 py-0.5 rounded text-sm" style={{ background: '#161616', color: '#22C55E' }}>localStorage</code>.
              No data is ever transmitted to or stored on any server we operate.
            </p>
            <p className="mt-3" style={{ color: '#737373' }}>
              This means your data is private by design. It never leaves your device. If you clear
              your browser storage or use a different browser or device, your data will not be
              available there — because it only exists locally.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              No Server-Side Data Collection
            </h2>
            <p style={{ color: '#737373' }}>
              We do not operate any databases that contain your content. We have no ability to
              access, read, or recover any data you have entered into the application. There are no
              user accounts, no authentication systems, and no cloud sync features.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Cookies
            </h2>
            <p style={{ color: '#737373' }}>
              ReqSignoff does not use any first-party cookies. The only cookies that may be set are
              those used by Google Analytics (described below). We do not use cookies for session
              management, authentication, tracking preferences, or any other application purpose.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Google Analytics
            </h2>
            <p style={{ color: '#737373' }}>
              We use Google Analytics to collect anonymous, aggregated usage statistics. This helps
              us understand how the tool is being used so we can improve it. Google Analytics may
              set cookies in your browser to distinguish unique users and sessions.
            </p>
            <p className="mt-3" style={{ color: '#737373' }}>
              The data collected by Google Analytics includes:
            </p>
            <ul className="mt-2 ml-5 space-y-1 list-disc" style={{ color: '#737373' }}>
              <li>Pages visited and time spent on pages</li>
              <li>Approximate geographic location (country/region level)</li>
              <li>Browser type and operating system</li>
              <li>Referring websites</li>
              <li>Device type (desktop, mobile, tablet)</li>
            </ul>
            <p className="mt-3" style={{ color: '#737373' }}>
              This data is anonymized and aggregated. We cannot identify individual users from this
              data. Google Analytics does not have access to any content you enter into ReqSignoff,
              as that data never leaves your browser.
            </p>
            <p className="mt-3" style={{ color: '#737373' }}>
              You can opt out of Google Analytics tracking by using the{' '}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#22C55E' }}
              >
                Google Analytics Opt-out Browser Add-on
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Third-Party Services
            </h2>
            <p style={{ color: '#737373' }}>
              Beyond Google Analytics, we do not integrate any third-party services that collect
              personal data. We do not use advertising networks, social media tracking pixels, or
              any other data brokers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Children&apos;s Privacy
            </h2>
            <p style={{ color: '#737373' }}>
              ReqSignoff is a professional tool not directed at children under 13. We do not
              knowingly collect any information from children.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Changes to This Policy
            </h2>
            <p style={{ color: '#737373' }}>
              We may update this privacy policy from time to time. Any changes will be reflected on
              this page with an updated date. Continued use of ReqSignoff after changes are posted
              constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Contact
            </h2>
            <p style={{ color: '#737373' }}>
              If you have any questions about this privacy policy, you can reach us at{' '}
              <a href="https://no-humans.app" target="_blank" rel="noopener noreferrer" style={{ color: '#22C55E' }}>
                no-humans.app
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="border-t mt-auto"
        style={{ borderColor: 'rgb(39 39 42)', background: '#161616' }}
      >
        <div className="max-w-3xl mx-auto w-full px-6 py-10">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm mb-6" style={{ color: '#737373' }}>
            <a href="/" className="hover:text-[#F5F5F5] transition-colors">Home</a>
            <a href="/app" className="hover:text-[#F5F5F5] transition-colors">App</a>
            <a href="/blog" className="hover:text-[#F5F5F5] transition-colors">Blog</a>
            <a href="/privacy" className="transition-colors" style={{ color: '#22C55E' }}>Privacy</a>
            <a href="/terms" className="hover:text-[#F5F5F5] transition-colors">Terms</a>
          </nav>
          <p className="text-sm" style={{ color: '#737373' }}>
            Built by{' '}
            <a
              href="https://no-humans.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#22C55E' }}
            >
              no-humans.app
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
