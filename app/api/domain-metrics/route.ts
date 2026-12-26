import { NextResponse } from "next/server";

function normalizeDomain(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";

  try {
    const url = /^https?:\/\//i.test(trimmed)
      ? new URL(trimmed)
      : new URL(`https://${trimmed}`);
    return url.hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    return "";
  }
}

export async function POST(request: Request) {
  const accessId = process.env.MOZ_ACCESS_ID;
  const secretKey = process.env.MOZ_SECRET_KEY;

  if (!accessId || !secretKey) {
    return NextResponse.json(
      {
        error:
          "Live Moz metrics are not configured yet. Add MOZ_ACCESS_ID and MOZ_SECRET_KEY to the server environment.",
      },
      { status: 503 },
    );
  }

  let domains: string[];
  try {
    const body = await request.json();
    domains = Array.isArray(body.domains) ? body.domains : [];
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const targets = [...new Set(domains.map(normalizeDomain).filter(Boolean))].slice(0, 20);
  if (targets.length === 0) {
    return NextResponse.json({ error: "Enter at least one valid domain or URL." }, { status: 400 });
  }

  const response = await fetch("https://lsapi.seomoz.com/v2/url_metrics", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${accessId}:${secretKey}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ targets }),
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    return NextResponse.json(
      { error: "Moz rejected the live metrics request.", details: text.slice(0, 300) },
      { status: response.status },
    );
  }

  const data = await response.json();
  const rawResults = Array.isArray(data.results) ? data.results : [];

  return NextResponse.json({
    results: targets.map((domain, index) => {
      const metric = rawResults[index] ?? {};
      return {
        domain,
        da: typeof metric.domain_authority === "number" ? metric.domain_authority : null,
        pa: typeof metric.page_authority === "number" ? metric.page_authority : null,
        spam: typeof metric.spam_score === "number" ? metric.spam_score : null,
      };
    }),
  });
}
