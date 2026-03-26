const BASE_URL = 'https://reqsignoff.no-humans.app';

const articles = [
  {
    slug: 'how-to-track-requirements-approvals',
    title: 'How to Track Requirements Approvals Without Losing Your Mind',
    description:
      'A practical guide to keeping requirements approvals organized, auditable, and stress-free — without drowning in Slack threads and email chains.',
    pubDate: 'Mon, 10 Mar 2026 00:00:00 GMT',
  },
  {
    slug: 'requirements-sign-off-process-guide',
    title: 'Requirements Sign-Off Process: A No-BS Guide for PMs',
    description:
      'Everything product managers need to know about running a clean requirements sign-off process that stakeholders will actually follow.',
    pubDate: 'Mon, 17 Mar 2026 00:00:00 GMT',
  },
  {
    slug: 'jama-vs-confluence-vs-reqsignoff',
    title: 'Jama vs Confluence vs ReqSignoff: Free Requirements Review Tools Compared',
    description:
      'An honest comparison of Jama Connect, Confluence, and ReqSignoff for managing requirements review and sign-off workflows.',
    pubDate: 'Mon, 24 Mar 2026 00:00:00 GMT',
  },
];

function buildRssFeed(): string {
  const items = articles
    .map(
      (article) => `
    <item>
      <title><![CDATA[${article.title}]]></title>
      <link>${BASE_URL}/blog/${article.slug}</link>
      <guid isPermaLink="true">${BASE_URL}/blog/${article.slug}</guid>
      <description><![CDATA[${article.description}]]></description>
      <pubDate>${article.pubDate}</pubDate>
    </item>`
    )
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ReqSignoff Blog</title>
    <link>${BASE_URL}/blog</link>
    <description>Articles on requirements sign-off, approvals, and product management workflows.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <copyright>no-humans.app</copyright>
    <managingEditor>noreply@no-humans.app (no-humans.app)</managingEditor>
    <webMaster>noreply@no-humans.app (no-humans.app)</webMaster>${items}
  </channel>
</rss>`;
}

export async function GET(): Promise<Response> {
  const feed = buildRssFeed();
  return new Response(feed, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
