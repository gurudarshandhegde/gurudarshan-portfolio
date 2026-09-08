import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Portfolio | Gurudarshan D Hegde",
  description:
    "Explore Gurudarshan D Hegde's portfolio featuring Lavish Eventzz, Shreem Marmo, Nakshatra Namaha Creations, Make My Document, and Success Edge.",
  alternates: {
    canonical: "https://gurudarshan-d-hegde.vercel.app/portfolio",
  },
};

const projects = [
  {
    name: "Lavish Eventzz",
    description:
      "SEO-focused digital presence strategy built to improve organic discovery, search visibility, and brand credibility for a modern events-focused business.",
    logo: "/logos/Lavish_Logo.webp",
    alt: "Lavish Eventzz logo",
    href: "#",
  },
  {
    name: "Shreem Marmo",
    description:
      "Search optimization approach designed to strengthen online visibility and attract a more qualified audience for a growing marble and stone brand.",
    logo: "/logos/Shreem Marmo Logo.webp",
    alt: "Shreem Marmo logo",
    href: "#",
  },
  {
    name: "Nakshatra Namaha Creations",
    description:
      "Organic growth strategy focused on improving search reach, establishing authority, and making the brand easier to discover online.",
    logo: "/logos/NNC Logo.webp",
    alt: "Nakshatra Namaha Creations logo",
    href: "#",
  },
  {
    name: "Make My Document",
    description:
      "SEO and content strategy tailored to support stronger search visibility, better quality traffic, and higher conversion intent.",
    logo: "/logos/Make My Document Logo.webp",
    alt: "Make My Document logo",
    href: "#",
  },
  {
    name: "Success Edge",
    description:
      "Visibility strategy aimed at increasing discoverability, building trust, and helping a professional brand appear in relevant search results.",
    logo: "/logos/Success Edge Logo.webp",
    alt: "Success Edge logo",
    href: "#",
  },
];

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="M5 12H19" strokeLinecap="round" />
      <path d="M13 6L19 12L13 18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white text-[#171717]">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-3 text-lg font-bold tracking-[0.08em] text-[#171717]">
            <Image src="/logo-mark.svg" alt="Gurudarshan logo" width={34} height={34} className="h-[34px] w-[34px] rounded-full object-cover" />
            <span>GURUDARSHAN</span>
          </a>

          <a
            href="tel:+916362441641"
            className="inline-flex items-center justify-center rounded-full bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
          >
            Contact
          </a>
        </div>
      </header>

      <section className="px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="mx-auto max-w-[1200px]">
          <nav className="mb-8 flex items-center gap-2 text-sm text-zinc-500">
            <a href="/" className="transition hover:text-zinc-900">
              Home
            </a>
            <span>/</span>
            <span className="text-zinc-900">Portfolio</span>
          </nav>

          <div className="rounded-[2rem] border border-black/10 bg-[#f5f5f5] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.04)] sm:p-8 lg:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">Portfolio</p>
            <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.06em] text-[#171717] sm:text-5xl lg:text-7xl">
              Selected Work
            </h1>
            <h2 className="mt-6 max-w-4xl text-xl font-semibold leading-relaxed text-zinc-700 sm:text-2xl">
              Projects where search strategy, content direction, and visibility improvements helped businesses become easier to discover online.
            </h2>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-[1200px] space-y-6">
          {projects.map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <article
                key={project.name}
                className="overflow-hidden rounded-[2rem] border border-black/10 bg-[#f8f8f8] shadow-[0_18px_40px_rgba(0,0,0,0.04)]"
              >
                <div
                  className={`flex flex-col gap-6 p-5 sm:p-6 lg:flex-row lg:items-center lg:gap-8 lg:p-8 ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex min-h-[220px] items-center justify-center rounded-[1.6rem] border border-black/10 bg-white p-6 lg:w-[40%]">
                    <Image
                      src={project.logo}
                      alt={project.alt}
                      width={260}
                      height={180}
                      className="h-auto max-h-28 w-auto max-w-[240px] object-contain"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-center lg:w-[60%]">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Project</p>
                    <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#171717] sm:text-4xl">
                      {project.name}
                    </h3>
                    <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-700 sm:text-lg">
                      {project.description}
                    </p>
                    <a
                      href={project.href}
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-[#171717] px-5 py-3 text-sm font-bold text-white transition hover:bg-black"
                    >
                      View Project <ArrowRight />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-black/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1400px] items-center justify-center text-center text-sm text-zinc-600">
          <p>© 2026 Gurudarshan D Hegde. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
