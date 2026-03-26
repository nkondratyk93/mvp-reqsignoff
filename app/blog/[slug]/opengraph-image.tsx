import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ReqSignoff Blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ARTICLE_TITLES: Record<string, string> = {
  "how-to-track-requirements-approvals":
    "How to Track Requirements Approvals Without Losing Your Mind",
  "requirements-sign-off-process-guide":
    "Requirements Sign-Off Process: A No-BS Guide for PMs",
  "jama-vs-confluence-vs-reqsignoff":
    "Jama vs Confluence vs ReqSignoff: Free Requirements Review Tools Compared",
};

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = ARTICLE_TITLES[slug] ?? "ReqSignoff Blog";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0C0C0C",
        }}
      >
        {/* Top: brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#22C55E",
            }}
          />
          <span
            style={{
              fontSize: "20px",
              fontWeight: 600,
              color: "#22C55E",
              letterSpacing: "-0.01em",
            }}
          >
            ReqSignoff
          </span>
        </div>

        {/* Middle: article title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "#737373",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Blog
          </div>
          <div
            style={{
              fontSize: title.length > 60 ? "40px" : "48px",
              fontWeight: 700,
              color: "#F5F5F5",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              maxWidth: "900px",
            }}
          >
            {title}
          </div>
        </div>

        {/* Bottom: site attribution */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: "16px",
              color: "#737373",
            }}
          >
            reqsignoff.no-humans.app
          </span>
          <span
            style={{
              fontSize: "14px",
              color: "#22C55E",
              fontWeight: 500,
            }}
          >
            Free · No signup required
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
