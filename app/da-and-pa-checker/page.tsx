"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type Result = {
  domain: string;
  da: number | null;
  pa: number | null;
  spam: number | null;
};

const faqs = [
  {
    question: "What is Domain Authority?",
    answer:
      "Domain Authority (DA) is a comparative SEO metric that estimates how strongly a website may perform in search. It is commonly used to compare websites and assess backlink strength.",
  },
  {
    question: "What is Page Authority?",
    answer:
      "Page Authority (PA) estimates the ranking strength of an individual page based on factors such as its backlink profile and overall authority.",
  },
  {
    question: "What is Spam Score?",
    answer:
      "Spam Score indicates the percentage of characteristics that may be associated with risky or low-quality websites. A lower score is generally preferable.",
  },
];

function normalizeDomain(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const host = new URL(withProtocol).hostname.replace(/^www\./, "");
    return host.toLowerCase();
  } catch {
    return trimmed
      .replace(/^https?:\/\//i, "")
      .replace(/^www\./i, "")
      .split("/")[0]
      .toLowerCase();
  }
}

export default function DaPaCheckerPage() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [removeDuplicates, setRemoveDuplicates] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const urlCount = useMemo(() => {
    return input
      .split(/\n|,/)
      .map(normalizeDomain)
      .filter(Boolean).length;
  }, [input]);

  function pasteUrls() {
    navigator.clipboard
      ?.readText()
      .then((text) => setInput(text))
      .catch(() => setError("Clipboard access is unavailable in this browser."));
  }

  async function runCheck() {
    setError("");
    let domains = input
      .split(/\n|,/)
      .map(normalizeDomain)
      .filter((domain) => domain && /^[^\s]+\.[^\s]+$/.test(domain));

    if (domains.length === 0) {
      setError("Enter at least one valid domain or URL.");
      return;
    }

    if (domains.length > 20) {
      setError("You can check up to 20 URLs at a time.");
      return;
    }

    if (removeDuplicates) domains = [...new Set(domains)];

    setLoading(true);
    setResults([]);

    try {
      const response = await fetch("/api/domain-metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domains }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to retrieve live domain metrics.");
        return;
      }

      setResults(data.results);
    } catch {
      setError("Unable to connect to the live metrics service.");
    } finally {
      setLoading(false);
    }
  }

  function exportResults() {
    if (results.length === 0) return;
    const rows = [
      ["Domain", "Domain Authority", "Page Authority", "Spam Score"],
      ...results.map((result) => [
        result.domain,
        result.da?.toString() ?? "",
        result.pa?.toString() ?? "",
        result.spam != null ? `${result.spam}%` : "",
      ]),
    ];
    const csv = rows
      .map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "da-pa-spam-results.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-white text-[#171717]">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-3 text-lg font-bold tracking-[0.08em]">
            <Image src="/logo-mark.svg" alt="Gurudarshan logo" width={34} height={34} className="h-[34px] w-[34px] rounded-full object-cover" />
            <span>GURUDARSHAN</span>
          </a>
          <a href="tel:+916362441641" className="inline-flex items-center justify-center rounded-full bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black">
            Contact
          </a>
        </div>
      </header>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-[1400px]">
          <nav className="mb-8 flex items-center gap-2 text-sm text-zinc-500" aria-label="Breadcrumb">
            <a href="/" className="transition hover:text-[#171717]">Home</a>
            <span>/</span>
            <span className="text-[#171717]">DA PA &amp; Spam Score Checker</span>
          </nav>

          <div className="mx-auto max-w-[900px] text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">Free SEO Utility</p>
            <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.06em] sm:text-5xl lg:text-7xl">
              DA, PA &amp; Spam Checker
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-700 sm:text-lg">
              Check domain metrics for multiple websites and export the results in one simple report.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-[1100px] rounded-[2rem] border border-black/10 bg-[#f7f7f7] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.07)] sm:p-5">
            <div className="flex items-center border-b border-black/10 px-3 py-3">
              <span className="rounded-full bg-[#171717] px-4 py-2 text-sm font-bold text-white">DA &amp; PA</span>
              <span className="ml-2 rounded-full px-4 py-2 text-sm font-semibold text-zinc-500">Spam Score</span>
            </div>

            <div className="p-3 sm:p-5">
              <div className="relative">
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Enter domains or URLs — one URL per line"
                  rows={7}
                  className="w-full resize-none rounded-[1.25rem] border border-black/10 bg-white px-5 pb-16 pt-5 text-sm leading-7 outline-none transition placeholder:text-zinc-400 focus:border-black/30 sm:text-base"
                />
                <button
                  type="button"
                  onClick={pasteUrls}
                  className="absolute bottom-4 right-4 rounded-lg border border-black/10 bg-[#f7f7f7] px-4 py-2 text-sm font-semibold transition hover:border-black/30"
                >
                  Paste URLs
                </button>
              </div>

              {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-600">
                  <span>{urlCount} / 20 URLs</span>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={removeDuplicates}
                      onChange={(event) => setRemoveDuplicates(event.target.checked)}
                      className="h-4 w-4 accent-[#171717]"
                    />
                    Remove duplicate domains
                  </label>
                </div>
                <button
                  type="button"
                  onClick={runCheck}
                  disabled={loading}
                  className="inline-flex min-w-[180px] items-center justify-center rounded-xl bg-[#171717] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-black disabled:cursor-wait disabled:opacity-70"
                >
                  {loading ? "Checking..." : "Check DA & PA"}
                </button>
              </div>
            </div>
          </div>

          {results.length > 0 && (
            <div className="mx-auto mt-8 max-w-[1100px] overflow-hidden rounded-[1.5rem] border border-black/10 bg-white">
              <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
                <p className="text-sm font-bold">Results <span className="ml-2 rounded-full bg-[#f1f1f1] px-2 py-1 text-xs text-zinc-600">{results.length}</span></p>
                <button type="button" onClick={exportResults} className="rounded-lg border border-black/15 px-4 py-2 text-sm font-bold transition hover:border-black">
                  Export CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#f7f7f7] text-xs uppercase tracking-[0.12em] text-zinc-500">
                    <tr>
                      <th className="px-5 py-4">Domain</th>
                      <th className="px-5 py-4">Domain Authority</th>
                      <th className="px-5 py-4">Page Authority</th>
                      <th className="px-5 py-4">Spam Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((result) => (
                      <tr key={result.domain} className="border-t border-black/10">
                        <td className="px-5 py-4 font-bold">{result.domain}</td>
                        <td className="px-5 py-4"><span className="rounded-full bg-[#f1f1f1] px-3 py-1.5 font-bold">{result.da ?? "N/A"}</span></td>
                        <td className="px-5 py-4"><span className="rounded-full bg-[#f1f1f1] px-3 py-1.5 font-bold">{result.pa ?? "N/A"}</span></td>
                        <td className="px-5 py-4"><span className="rounded-full bg-[#f1f1f1] px-3 py-1.5 font-bold">{result.spam != null ? `${result.spam}%` : "N/A"}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-black/10 bg-[#f6f6f6] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">About the Metrics</p>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.05em] sm:text-5xl">Understand your domain strength</h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              ["DA", "Domain Authority estimates a website's overall ability to rank compared with other sites."],
              ["PA", "Page Authority estimates the ranking strength of a specific page in search results."],
              ["Spam", "Spam Score highlights characteristics that may indicate a higher risk of low-quality or suspicious links."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-[1.8rem] border border-black/10 bg-white p-6">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#171717] text-sm font-bold text-white">{title}</div>
                <p className="mt-5 text-base leading-7 text-zinc-700">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Frequently Asked Questions</p>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.05em] sm:text-5xl">Common questions</h2>
          <div className="mt-8 border-t border-black/10">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="border-b border-black/10">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between gap-5 py-6 text-left text-lg font-bold"
                >
                  {faq.question}
                  <span className="text-2xl font-normal">{openFaq === index ? "−" : "+"}</span>
                </button>
                {openFaq === index && <p className="max-w-3xl pb-6 leading-7 text-zinc-700">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Gurudarshan D Hegde. All rights reserved.</p>
          <a href="/" className="font-semibold text-[#171717]">Back to homepage</a>
        </div>
      </footer>
    </main>
  );
}
