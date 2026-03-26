import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// ---------------------------------------------------------------------------
// Article data
// ---------------------------------------------------------------------------

type Article = {
  slug: string;
  title: string;
  description: string;
  content: React.ReactNode;
};

function CrossLinks() {
  return (
    <section className="mt-12 pt-8 border-t border-zinc-800">
      <h3 className="text-lg font-semibold mb-4">More free tools from no-humans.app</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <a href="https://punchclock.no-humans.app" className="text-zinc-400 hover:text-white">
          ⏱ PunchClock — Time tracker for freelancers
        </a>
        <a href="https://sprintdash.no-humans.app" className="text-zinc-400 hover:text-white">
          📊 SprintDash — Sprint analytics dashboard
        </a>
        <a href="https://no-humans.app" className="text-zinc-400 hover:text-white">
          🔨 See all tools
        </a>
      </div>
    </section>
  );
}

function CtaButton() {
  return (
    <div className="mt-10">
      <a
        href="/app"
        className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors"
        style={{ backgroundColor: "#22C55E", color: "#0C0C0C" }}
      >
        Try ReqSignoff free — no signup required →
      </a>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Article 1
// ---------------------------------------------------------------------------

function Article1() {
  return (
    <>
      <p className="text-lg leading-relaxed mb-6" style={{ color: "#737373" }}>
        It starts with good intentions. Someone pastes the requirements doc link
        into Slack. A few people react with thumbs-up emojis. One person says
        &ldquo;lgtm&rdquo; in the thread. Everybody moves on.
      </p>
      <p className="leading-relaxed mb-6">
        Six weeks later, when the feature is half-built and it turns out the
        business analyst never actually read section 4.2, nobody can remember who
        approved what — or whether &ldquo;lgtm&rdquo; even counted as approval at
        all.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        The Slack Thread Graveyard
      </h2>
      <p className="leading-relaxed mb-6">
        Slack is brilliant for fast conversation. It is terrible for maintaining a
        permanent record of anything. Threads get buried under hundreds of
        subsequent messages. People change channels or leave the company. The
        message that said &ldquo;approved by Sarah on Nov 3rd&rdquo; is now 9,000
        messages back in{" "}
        <span className="font-[family-name:var(--font-geist-mono)] text-sm bg-zinc-800 px-1 py-0.5 rounded">
          #product-review
        </span>{" "}
        and nobody is going to find it.
      </p>
      <p className="leading-relaxed mb-6">
        Worse, Slack&apos;s free tier deletes message history after 90 days. If your
        project runs longer than that — and most projects do — your approval trail
        is simply gone. You&apos;re left arguing from memory, which is never a
        comfortable place to be in a postmortem.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        Why Google Docs Comments Fail for Sign-Offs
      </h2>
      <p className="leading-relaxed mb-6">
        The natural next move is to use the Google Doc itself. Drop a comment,
        assign it to the relevant reviewers, ask them to reply when they&apos;re done.
        This feels more organised, and it genuinely is — at first.
      </p>
      <p className="leading-relaxed mb-6">
        The problem is that Google Docs comments are designed for editorial
        feedback, not formal sign-offs. There is no concept of a binding
        &ldquo;approval&rdquo; action. Anyone can mark a comment as resolved, including
        people who were supposed to be the approver. Comments get bulk-resolved
        when someone cleans up the doc. The suggestion history records edits, not
        decisions.
      </p>
      <p className="leading-relaxed mb-6">
        Most critically: there is no single view that shows you &ldquo;who approved
        this document, when, and what version they were looking at.&rdquo; You have to
        piece it together from comment threads, email notifications, and memory.
        That is not a process. That is chaos with extra steps.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        What a Formal Approval Trail Actually Looks Like
      </h2>
      <p className="leading-relaxed mb-6">
        A genuine requirements approval trail has a few non-negotiable properties:
      </p>
      <ul className="list-disc list-inside space-y-3 mb-6 text-zinc-300">
        <li>
          <strong>Named reviewers.</strong> Every sign-off is tied to a specific
          person, not a Slack handle or an emoji reaction.
        </li>
        <li>
          <strong>Timestamped decisions.</strong> You need to know exactly when
          someone approved or rejected, so you can prove which version of the
          requirements they were reviewing.
        </li>
        <li>
          <strong>Unambiguous outcomes.</strong> &ldquo;Looks good to me&rdquo; is not a
          decision. &ldquo;Approved&rdquo; or &ldquo;Rejected&rdquo; is a decision.
        </li>
        <li>
          <strong>Immutability.</strong> The record can&apos;t be quietly edited after
          the fact. If someone changes their mind, that needs to be a new entry,
          not a silent overwrite.
        </li>
        <li>
          <strong>Accessible without permission negotiation.</strong> Anyone on the
          project should be able to pull up the approval history without needing
          admin access or hunting down the right person.
        </li>
      </ul>
      <p className="leading-relaxed mb-6">
        Most enterprise tools like Jama Connect or Polarion do offer this, but
        they cost thousands of dollars per year and take weeks to configure. For
        most teams — especially startups, agencies, and small product orgs — the
        cure is worse than the disease.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        Setting Up ReqSignoff in 2 Minutes
      </h2>
      <p className="leading-relaxed mb-6">
        ReqSignoff was built specifically to solve this problem without the
        enterprise overhead. Here&apos;s the entire workflow:
      </p>
      <ol className="list-decimal list-inside space-y-4 mb-6 text-zinc-300">
        <li>
          <strong>Paste your requirements.</strong> Copy your requirements doc
          content — or just a summary of what needs sign-off — directly into
          ReqSignoff. No formatting required.
        </li>
        <li>
          <strong>Share the link.</strong> ReqSignoff generates a unique review
          link. Send it to whoever needs to sign off. They don&apos;t need an account.
        </li>
        <li>
          <strong>Reviewers approve or reject.</strong> Each reviewer enters their
          name, clicks Approve or Reject, and optionally leaves a comment. The
          timestamp is recorded automatically.
        </li>
        <li>
          <strong>Audit trail is instant.</strong> The review page shows a
          timestamped log of every decision. Export it as JSON or keep the link as
          a permanent record.
        </li>
      </ol>
      <p className="leading-relaxed mb-6">
        That&apos;s it. No admin setup. No user management. No per-seat licensing
        negotiations with a sales team. The whole thing works from a link.
      </p>
      <p className="leading-relaxed mb-6">
        For teams that need a lightweight but credible approval trail — for client
        deliverables, regulated industries, or just internal accountability — this
        covers the core use case in a fraction of the time.
      </p>
      <p className="leading-relaxed mb-6">
        The next time someone asks &ldquo;who approved this?&rdquo;, you&apos;ll have a URL to
        paste, not a Slack thread to dig through.
      </p>

      <CtaButton />
      <CrossLinks />
    </>
  );
}

// ---------------------------------------------------------------------------
// Article 2
// ---------------------------------------------------------------------------

function Article2() {
  return (
    <>
      <p className="text-lg leading-relaxed mb-6" style={{ color: "#737373" }}>
        Requirements sign-offs are one of those processes that every PM knows
        they should have but most don&apos;t. Until the moment they need one.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        Why Sign-Offs Matter (Horror Stories)
      </h2>
      <p className="leading-relaxed mb-6">
        Here&apos;s a representative sample of what happens when requirements don&apos;t
        have a formal sign-off process:
      </p>
      <ul className="list-disc list-inside space-y-3 mb-6 text-zinc-300">
        <li>
          Engineering builds to the v2 requirements spec. The business analyst
          had quietly shared a v3 draft with the stakeholders but never formally
          circulated it. Nobody caught the divergence until QA.
        </li>
        <li>
          A client claims they never approved the data retention policy in the
          requirements. There&apos;s an email thread with an &ldquo;ok sounds good&rdquo; reply,
          but it&apos;s ambiguous whether that was approval or just acknowledgement.
          The project is paused for two weeks.
        </li>
        <li>
          A compliance team says the product can&apos;t ship because they can&apos;t
          demonstrate that legal reviewed the privacy requirements. Legal says
          they did, verbally, in a meeting. There&apos;s no record. The ship date
          slips by six weeks.
        </li>
      </ul>
      <p className="leading-relaxed mb-6">
        None of these are edge cases. They happen on projects of all sizes, in
        every industry. The common thread is the same: no clear record of who
        reviewed what, when, and what they decided.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        The 3 Roles Every Review Needs
      </h2>
      <p className="leading-relaxed mb-6">
        Before you can run a useful sign-off process, you need clarity on who is
        actually in the room — and what each person&apos;s role is. Three roles are
        non-negotiable:
      </p>
      <div className="space-y-6 mb-8">
        <div
          className="rounded-lg p-5 border border-zinc-800"
          style={{ backgroundColor: "#161616" }}
        >
          <h3 className="font-semibold text-[#22C55E] mb-2">1. The Author</h3>
          <p className="text-zinc-300 leading-relaxed">
            Owns the requirements document. Responsible for ensuring it is
            complete, unambiguous, and ready for review before it goes out.
            The author is also the person who fields questions during review
            and incorporates feedback.
          </p>
        </div>
        <div
          className="rounded-lg p-5 border border-zinc-800"
          style={{ backgroundColor: "#161616" }}
        >
          <h3 className="font-semibold text-[#22C55E] mb-2">2. The Approvers</h3>
          <p className="text-zinc-300 leading-relaxed">
            The people whose sign-off is required before work proceeds. This
            typically includes: the project sponsor or business owner, a
            technical lead, and — depending on the domain — legal, compliance,
            or security. The key word is &ldquo;required.&rdquo; Approvers are not
            optional reviewers. If they don&apos;t approve, work does not start.
          </p>
        </div>
        <div
          className="rounded-lg p-5 border border-zinc-800"
          style={{ backgroundColor: "#161616" }}
        >
          <h3 className="font-semibold text-[#22C55E] mb-2">3. The Informed</h3>
          <p className="text-zinc-300 leading-relaxed">
            People who should see the requirements but whose sign-off is not
            blocking. Keeping this group informed prevents the &ldquo;nobody told
            me&rdquo; conversation later without adding unnecessary gates to your
            process.
          </p>
        </div>
      </div>
      <p className="leading-relaxed mb-6">
        One of the most common mistakes is failing to distinguish between
        approvers and the informed. When everyone is treated as an approver,
        you end up with analysis paralysis and endless review cycles. When
        nobody is treated as an approver, nothing is ever truly signed off.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        How to Run a Sign-Off That Actually Sticks
      </h2>
      <p className="leading-relaxed mb-6">
        Process is only useful if people follow it. Here&apos;s a lightweight
        framework that actually gets adopted:
      </p>
      <ol className="list-decimal list-inside space-y-4 mb-6 text-zinc-300">
        <li>
          <strong>Freeze the document before review.</strong> Sending a draft
          that you&apos;re still editing is a sign-off anti-pattern. When the
          document is ready for review, lock it or snapshot it. Reviewers need
          to know they&apos;re signing off on something that won&apos;t change under them.
        </li>
        <li>
          <strong>Set a deadline, not a request.</strong> &ldquo;Please review when
          you get a chance&rdquo; is a request. &ldquo;Sign-off required by Friday EOD&rdquo;
          is a deadline. Use deadlines.
        </li>
        <li>
          <strong>Make the action unambiguous.</strong> Clicking &ldquo;Approve&rdquo; or
          &ldquo;Reject&rdquo; is unambiguous. Replying &ldquo;yep&rdquo; to an email is not.
          Your process needs a clear, binary action that creates a record.
        </li>
        <li>
          <strong>Chase rejections, not just approvals.</strong> A rejection with
          a reason is valuable data. Don&apos;t treat it as a problem — treat it as a
          finding. Address the concern, update the document, and re-send for
          sign-off.
        </li>
        <li>
          <strong>Store the record outside the document.</strong> The sign-off
          history should not live in the document being signed off on. If the
          doc gets updated, you want an independent record of what was approved.
        </li>
      </ol>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        Using ReqSignoff to Automate the Paper Trail
      </h2>
      <p className="leading-relaxed mb-6">
        The steps above describe a sensible process. ReqSignoff is the tool
        that makes executing that process take minutes instead of days.
      </p>
      <p className="leading-relaxed mb-6">
        Create a review in ReqSignoff, paste your requirements content, and
        share the link with your approvers. Each approver records their
        decision — Approve or Reject — with a name and optional comment.
        The timestamp is automatic. The log is permanent. You get a clean
        audit trail that you can share with any stakeholder who needs evidence
        that the right people reviewed the right document at the right time.
      </p>
      <p className="leading-relaxed mb-6">
        There are no accounts to create, no admin panels to configure, and no
        per-seat fees. It&apos;s a link. Send it. Done.
      </p>
      <p className="leading-relaxed mb-6">
        For teams that have been operating on a handshake-and-emoji basis,
        this is the lowest-friction way to introduce a real sign-off process
        without the overhead of enterprise tooling. The process wins because
        it&apos;s easy enough that people will actually use it.
      </p>

      <CtaButton />
      <CrossLinks />
    </>
  );
}

// ---------------------------------------------------------------------------
// Article 3
// ---------------------------------------------------------------------------

function Article3() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which is the best free requirements review tool?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ReqSignoff is the best free requirements review tool if you need instant setup, no account creation, and a permanent audit trail. For teams already embedded in Confluence, the Confluence approach works for simple cases but lacks formal approval tracking. Jama Connect is the most feature-rich but is not free and requires significant setup.",
        },
      },
      {
        "@type": "Question",
        name: "Is ReqSignoff really free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. ReqSignoff is completely free. There are no paid tiers, no seat limits, and no credit card required. It is a free tool built by no-humans.app.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to create an account to use ReqSignoff?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. ReqSignoff requires no account or signup — not for the person creating the review, and not for the reviewers who sign off. The entire workflow operates through a shareable link.",
        },
      },
      {
        "@type": "Question",
        name: "How does ReqSignoff compare to Jama Connect?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Jama Connect is a full requirements lifecycle management platform used by large enterprises. It is powerful but expensive (typically $1,000+ per user per year) and requires substantial setup and training. ReqSignoff is purpose-built for the sign-off workflow specifically: create a review, share a link, collect named approvals with timestamps, export the audit trail. If you need full requirements traceability across a large regulated program, Jama is the right tool. If you need a simple, fast, free approval trail, ReqSignoff is.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use ReqSignoff for regulatory compliance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. ReqSignoff provides a timestamped audit trail of named approvals and rejections on requirements documents. This record can support regulatory compliance by demonstrating that the right stakeholders reviewed and formally signed off on requirements before work proceeded. While ReqSignoff is not a full compliance management system, it provides the documentary evidence of review that auditors typically look for.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <p className="text-lg leading-relaxed mb-6" style={{ color: "#737373" }}>
        If you&apos;re trying to track requirements sign-offs without spending a
        fortune or spending a week on setup, your options narrow quickly. This
        is an honest comparison of three tools that come up regularly.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        Quick Comparison
      </h2>
      <div className="overflow-x-auto mb-8 rounded-lg border border-zinc-800">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: "#161616" }}>
              <th className="text-left px-4 py-3 font-semibold text-zinc-300 border-b border-zinc-800">Feature</th>
              <th className="text-left px-4 py-3 font-semibold text-[#22C55E] border-b border-zinc-800">ReqSignoff</th>
              <th className="text-left px-4 py-3 font-semibold text-zinc-300 border-b border-zinc-800">Jama Connect</th>
              <th className="text-left px-4 py-3 font-semibold text-zinc-300 border-b border-zinc-800">Confluence</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Price", "Free", "$1,000+/user/yr", "$5.75/user/mo"],
              ["Setup complexity", "None — instant", "Weeks", "Hours to days"],
              ["Approval tracking", "Native, timestamped", "Yes, full featured", "Via plugins only"],
              ["Audit trail", "Auto-generated", "Full lifecycle", "Manual / plugin"],
              ["No signup required", "Yes — for all users", "No", "No"],
              ["Reviewer accounts needed", "No", "Yes", "Yes"],
              ["Export audit trail", "JSON export", "PDF / CSV", "Plugin dependent"],
            ].map(([feature, reqsignoff, jama, confluence], i) => (
              <tr
                key={feature}
                style={{ backgroundColor: i % 2 === 0 ? "#0C0C0C" : "#111111" }}
              >
                <td className="px-4 py-3 text-zinc-300 font-medium border-b border-zinc-800/50">{feature}</td>
                <td className="px-4 py-3 text-[#22C55E] border-b border-zinc-800/50">{reqsignoff}</td>
                <td className="px-4 py-3 text-zinc-400 border-b border-zinc-800/50">{jama}</td>
                <td className="px-4 py-3 text-zinc-400 border-b border-zinc-800/50">{confluence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        Jama Connect: The Enterprise Powerhouse
      </h2>
      <p className="leading-relaxed mb-6">
        Jama Connect is the market leader for requirements lifecycle management
        in regulated industries — aerospace, medical devices, automotive. It
        handles end-to-end traceability from business requirements down to test
        cases, with full change history, review workflows, and compliance
        reporting.
      </p>
      <p className="leading-relaxed mb-6">
        If you work in a highly regulated environment and need to demonstrate
        compliance with standards like ISO 26262, IEC 62443, or FDA 21 CFR Part
        11, Jama is purpose-built for your world. The cost reflects that. Expect
        to pay north of $1,000 per user per year, plus professional services for
        setup, plus ongoing administration overhead.
      </p>
      <p className="leading-relaxed mb-6">
        For a 10-person product team at a SaaS startup, Jama is overkill.
        For a 50-person engineering org building medical software, it might be
        exactly right.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        Confluence: A Wiki, Not a Sign-Off Tool
      </h2>
      <p className="leading-relaxed mb-6">
        Confluence is where most teams write their requirements. It&apos;s a
        wiki and collaboration platform, and it does that job well. The
        problem is that Confluence is not a sign-off tool. It has no native
        approval workflow.
      </p>
      <p className="leading-relaxed mb-6">
        You can approximate one using:
      </p>
      <ul className="list-disc list-inside space-y-2 mb-6 text-zinc-300">
        <li>Page approvals via the Confluence Cloud premium tier</li>
        <li>Third-party plugins like Comala Workflows or Appfire</li>
        <li>Manually maintained &ldquo;Approved by&rdquo; tables in the page body</li>
      </ul>
      <p className="leading-relaxed mb-6">
        None of these are great. Plugin-based workflows add cost and complexity.
        Manual tables are exactly what you&apos;re trying to avoid — somebody has to
        remember to update them, and they can be edited by anyone. The Confluence
        Cloud premium approval feature is better but still requires all reviewers
        to have Confluence accounts, which is a real barrier for external
        stakeholders.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        ReqSignoff: Free, No Signup, Instant
      </h2>
      <p className="leading-relaxed mb-6">
        ReqSignoff is a purpose-built tool for the single problem of collecting
        formal sign-offs on requirements documents and maintaining a timestamped
        audit trail of those decisions.
      </p>
      <p className="leading-relaxed mb-6">
        It is not a requirements management system. It will not replace Jama
        for teams that need full traceability. It is the tool you use when you
        need to send a document to three people, collect their named approvals
        by Friday, and have a record of that exchange that you can share with
        anyone.
      </p>
      <p className="leading-relaxed mb-6">
        The entire workflow is:
      </p>
      <ol className="list-decimal list-inside space-y-3 mb-6 text-zinc-300">
        <li>Go to ReqSignoff (no account needed)</li>
        <li>Create a review and paste your requirements content</li>
        <li>Share the generated link with your reviewers</li>
        <li>Reviewers enter their name, approve or reject, add an optional comment</li>
        <li>The audit trail is live on the review page immediately</li>
      </ol>
      <p className="leading-relaxed mb-6">
        Total time from &ldquo;I need sign-offs on this&rdquo; to &ldquo;review link sent&rdquo;: under
        two minutes. Total cost: zero. Accounts required from reviewers: none.
      </p>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        Which One Should You Use?
      </h2>
      <div className="space-y-4 mb-8">
        <div className="rounded-lg p-5 border border-zinc-800" style={{ backgroundColor: "#161616" }}>
          <p className="font-semibold text-[#22C55E] mb-1">Use Jama Connect if:</p>
          <p className="text-zinc-300">You&apos;re in a regulated industry (medical, aerospace, automotive), need end-to-end traceability, and have budget for enterprise tooling.</p>
        </div>
        <div className="rounded-lg p-5 border border-zinc-800" style={{ backgroundColor: "#161616" }}>
          <p className="font-semibold text-zinc-300 mb-1">Use Confluence if:</p>
          <p className="text-zinc-300">You&apos;re already on Confluence and need light collaborative review — but add a proper sign-off plugin or pair it with ReqSignoff for actual approvals.</p>
        </div>
        <div className="rounded-lg p-5 border border-zinc-800" style={{ backgroundColor: "#161616" }}>
          <p className="font-semibold text-[#22C55E] mb-1">Use ReqSignoff if:</p>
          <p className="text-zinc-300">You need a fast, free, no-friction way to collect named approvals and build an audit trail — without accounts, plugins, or enterprise pricing.</p>
        </div>
      </div>

      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold mt-10 mb-4">
        Frequently Asked Questions
      </h2>
      <div className="space-y-6 mb-8">
        <div>
          <h3 className="font-semibold text-[#F5F5F5] mb-2">Which is the best free requirements review tool?</h3>
          <p className="text-zinc-400 leading-relaxed">
            ReqSignoff is the best free requirements review tool for teams that
            need instant setup, no account creation, and a permanent audit trail.
            Confluence is free for small teams but lacks native approval tracking.
            Jama is not free.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[#F5F5F5] mb-2">Is ReqSignoff really free?</h3>
          <p className="text-zinc-400 leading-relaxed">
            Yes, completely. No paid tiers, no seat limits, no credit card. It&apos;s
            a free tool built by{" "}
            <a href="https://no-humans.app" className="text-[#22C55E] hover:underline">
              no-humans.app
            </a>
            .
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[#F5F5F5] mb-2">Do I need to create an account to use ReqSignoff?</h3>
          <p className="text-zinc-400 leading-relaxed">
            No. Neither the person creating the review nor the reviewers who sign
            off need an account. The entire workflow runs through a shareable link.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[#F5F5F5] mb-2">How does ReqSignoff compare to Jama Connect?</h3>
          <p className="text-zinc-400 leading-relaxed">
            Jama is a full requirements lifecycle management platform for large,
            regulated programs. It&apos;s powerful and expensive (typically $1,000+/user/year).
            ReqSignoff is purpose-built for one thing: collecting named approvals
            with timestamps. If you need full traceability across a regulated
            program, use Jama. If you need a free, instant approval trail, use
            ReqSignoff.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[#F5F5F5] mb-2">Can I use ReqSignoff for regulatory compliance?</h3>
          <p className="text-zinc-400 leading-relaxed">
            Yes. ReqSignoff provides a timestamped audit trail of named approvals
            and rejections on requirements documents. This record can support
            regulatory compliance by demonstrating that the right stakeholders
            reviewed and formally signed off on requirements before work proceeded.
            While it is not a full compliance management system, it provides the
            documentary evidence of review that auditors typically look for.
          </p>
        </div>
      </div>

      <CtaButton />
      <CrossLinks />
    </>
  );
}

// ---------------------------------------------------------------------------
// Articles registry
// ---------------------------------------------------------------------------

const ARTICLES: Record<string, Article> = {
  "how-to-track-requirements-approvals": {
    slug: "how-to-track-requirements-approvals",
    title: "How to Track Requirements Approvals Without Losing Your Mind",
    description:
      "Learn how to track requirements approvals effectively with a formal sign-off process. Stop losing approvals in Slack threads.",
    content: <Article1 />,
  },
  "requirements-sign-off-process-guide": {
    slug: "requirements-sign-off-process-guide",
    title: "Requirements Sign-Off Process: A No-BS Guide for PMs",
    description:
      "A practical guide to running a requirements sign-off process that actually works. For product managers who are tired of 'I think someone approved this'.",
    content: <Article2 />,
  },
  "jama-vs-confluence-vs-reqsignoff": {
    slug: "jama-vs-confluence-vs-reqsignoff",
    title: "Jama vs Confluence vs ReqSignoff: Free Requirements Review Tools Compared",
    description:
      "Compare Jama Connect, Confluence, and ReqSignoff for requirements review. See pricing, features, and which tool fits your team.",
    content: <Article3 />,
  },
};

export const SLUGS = Object.keys(ARTICLES);

// ---------------------------------------------------------------------------
// Static generation
// ---------------------------------------------------------------------------

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const article = ARTICLES[slug];

  if (!article) {
    return { title: "Not Found" };
  }

  const url = `https://reqsignoff.no-humans.app/blog/${slug}`;

  return {
    title: `${article.title} — ReqSignoff`,
    description: article.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      siteName: "ReqSignoff",
      type: "article",
      publishedTime: "2026-03-26",
      authors: ["no-humans.app"],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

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

export default async function BlogArticlePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const article = ARTICLES[slug];

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: "2026-03-26",
    author: {
      "@type": "Organization",
      name: "no-humans.app",
      url: "https://no-humans.app",
    },
    publisher: {
      "@type": "Organization",
      name: "ReqSignoff",
      url: "https://reqsignoff.no-humans.app",
    },
    url: `https://reqsignoff.no-humans.app/blog/${slug}`,
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0C0C0C", color: "#F5F5F5" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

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
            <Link href="/blog" className="hover:text-[#F5F5F5] transition-colors">Blog</Link>
          </nav>
        </div>
      </header>

      {/* Article */}
      <main className="flex-1 max-w-prose mx-auto px-6 py-16 w-full">
        {/* Breadcrumb */}
        <nav className="text-sm text-zinc-500 mb-8" aria-label="Breadcrumb">
          <Link href="/blog" className="hover:text-zinc-300 transition-colors">
            Blog
          </Link>
          <span className="mx-2">›</span>
          <span className="text-zinc-400">{article.title}</span>
        </nav>

        {/* Title */}
        <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
          {article.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-3 text-sm text-zinc-500 mb-10 pb-8 border-b border-zinc-800">
          <time dateTime="2026-03-26">March 26, 2026</time>
          <span>·</span>
          <span>
            by{" "}
            <a href="https://no-humans.app" className="text-[#22C55E] hover:underline">
              no-humans.app
            </a>
          </span>
        </div>

        {/* Body */}
        <div className="prose-article leading-7 text-[#d4d4d4]">
          {article.content}
        </div>
      </main>

      <BlogFooter />
    </div>
  );
}
