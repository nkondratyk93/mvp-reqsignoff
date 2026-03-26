# ReqSignoff

Free requirements review and sign-off tracker. Stop digging through Slack threads to find who approved what — get a clear audit trail of formal approvals on requirements docs.

**Live:** https://reqsignoff.no-humans.app

## Features
- Create requirements documents with rich text content
- Add reviewers by role (QA, Engineering, Legal, Design, PM)
- Dashboard showing approval status across all docs
- Complete audit trail — who approved what version, when
- Version tracking with automatic bumps on edits
- Shareable review links — no account needed

## Tech Stack
Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, Supabase (anonymous auth + persistence)

## Development
```bash
npm install && npm run dev
```
Open http://localhost:3000
