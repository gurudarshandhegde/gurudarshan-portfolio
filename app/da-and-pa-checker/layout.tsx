import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DA PA Checker | Domain Authority, Page Authority & Spam Score",
  description:
    "Check Domain Authority, Page Authority and Spam Score for multiple websites in one simple SEO tool.",
  alternates: {
    canonical:
      "https://gurudarshan-d-hegde.vercel.app/da-and-pa-checker",
  },
};

export default function DaPaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
