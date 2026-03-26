import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Terms of Service — ReqSignoff',
  description:
    'ReqSignoff terms of service. This tool is provided as-is with no warranty. Use at your own discretion. We are not liable for any decisions made using this tool.',
};

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="text-sm mb-12" style={{ color: '#737373' }}>
          Last updated: March 26, 2026
        </p>

        <div className="space-y-10 text-base leading-relaxed font-[family-name:var(--font-sans)]" style={{ color: '#F5F5F5' }}>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Acceptance of Terms
            </h2>
            <p style={{ color: '#737373' }}>
              By accessing or using ReqSignoff (&quot;the tool&quot;, &quot;the service&quot;), you agree to be
              bound by these Terms of Service. If you do not agree to these terms, please do not
              use the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Provided As-Is
            </h2>
            <p style={{ color: '#737373' }}>
              ReqSignoff is provided <strong style={{ color: '#F5F5F5' }}>&quot;as-is&quot;</strong> and{' '}
              <strong style={{ color: '#F5F5F5' }}>&quot;as available&quot;</strong> without any warranty of any kind,
              either express or implied. This includes, but is not limited to, implied warranties of
              merchantability, fitness for a particular purpose, and non-infringement.
            </p>
            <p className="mt-3" style={{ color: '#737373' }}>
              We do not warrant that:
            </p>
            <ul className="mt-2 ml-5 space-y-1 list-disc" style={{ color: '#737373' }}>
              <li>The service will be uninterrupted, timely, secure, or error-free</li>
              <li>The results obtained from using the service will be accurate or reliable</li>
              <li>Any errors in the service will be corrected</li>
              <li>The service will meet your specific requirements or expectations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              No Liability for Decisions
            </h2>
            <p style={{ color: '#737373' }}>
              ReqSignoff is a tool to help organize and track requirements sign-off workflows. It is
              not a substitute for professional judgment, legal review, or organizational
              governance processes.
            </p>
            <p className="mt-3" style={{ color: '#737373' }}>
              We are <strong style={{ color: '#F5F5F5' }}>not liable</strong> for any decisions made using this
              tool, including but not limited to:
            </p>
            <ul className="mt-2 ml-5 space-y-1 list-disc" style={{ color: '#737373' }}>
              <li>Product, engineering, or business decisions based on sign-off records</li>
              <li>Legal or contractual decisions where sign-off records are used as evidence</li>
              <li>Losses arising from data stored in localStorage being cleared or lost</li>
              <li>Losses arising from relying on the tool&apos;s availability or uptime</li>
              <li>Any direct, indirect, incidental, consequential, or punitive damages</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Limitation of Liability
            </h2>
            <p style={{ color: '#737373' }}>
              To the fullest extent permitted by applicable law, in no event shall no-humans.app,
              its operators, contributors, or affiliates be liable for any damages whatsoever,
              including without limitation any direct, indirect, special, incidental, consequential,
              or exemplary damages arising out of or in connection with your use of, or inability
              to use, this service — even if we have been advised of the possibility of such damages.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Data Responsibility
            </h2>
            <p style={{ color: '#737373' }}>
              All data you create in ReqSignoff is stored in your browser&apos;s localStorage. You are
              solely responsible for backing up, exporting, or otherwise preserving any data you
              consider important. We have no ability to recover data that has been lost due to
              browser storage being cleared, device failure, or any other cause.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Acceptable Use
            </h2>
            <p style={{ color: '#737373' }}>
              You agree to use ReqSignoff only for lawful purposes. You may not use the service in
              any way that could damage, disable, overburden, or impair the service, or interfere
              with any other party&apos;s use of the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Intellectual Property
            </h2>
            <p style={{ color: '#737373' }}>
              The ReqSignoff application, including its code, design, and documentation, is the
              property of no-humans.app. You may use the tool freely but may not copy, reproduce,
              or redistribute the application itself without permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Changes to the Service
            </h2>
            <p style={{ color: '#737373' }}>
              We reserve the right to modify, suspend, or discontinue the service at any time
              without notice. We are not liable to you or any third party for any such modification,
              suspension, or discontinuation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Changes to These Terms
            </h2>
            <p style={{ color: '#737373' }}>
              We may revise these terms at any time. Updated terms will be posted on this page with
              a revised date. Your continued use of ReqSignoff after any changes constitutes your
              acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Governing Law
            </h2>
            <p style={{ color: '#737373' }}>
              These terms shall be governed by and construed in accordance with applicable law.
              Any disputes arising from these terms or your use of the service shall be resolved
              in the appropriate jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 font-[family-name:var(--font-display)]" style={{ color: '#F5F5F5' }}>
              Contact
            </h2>
            <p style={{ color: '#737373' }}>
              Questions about these terms? Reach us at{' '}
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
            <a href="/privacy" className="hover:text-[#F5F5F5] transition-colors">Privacy</a>
            <a href="/terms" className="transition-colors" style={{ color: '#22C55E' }}>Terms</a>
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
