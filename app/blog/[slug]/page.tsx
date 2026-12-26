import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "../data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) return {};

  return {
    title: `${post.title} | Gurudarshan D Hegde`,
    description: post.excerpt,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const publishedDate = new Date(post.date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-[#f4f4f2] text-[#171717]">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 lg:px-8">
          <a href="/" className="flex items-center gap-3 text-sm font-black tracking-[0.12em]">
            <img src="/logo-mark.svg" alt="Gurudarshan D Hegde" className="h-10 w-10 rounded-full object-cover" />
            GURUDARSHAN
          </a>
          <a href="tel:+916362441641" className="rounded-full border border-black px-5 py-2.5 text-sm font-bold transition hover:bg-black hover:text-white">
            Contact
          </a>
        </div>
      </header>

      <section className="bg-[#171717] text-white">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-8 lg:px-8 lg:pb-24">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-white/60" aria-label="Breadcrumb">
            <a href="/" className="transition hover:text-white">Home</a>
            <span>/</span>
            <a href="/blog" className="transition hover:text-white">Blog</a>
            <span>/</span>
            <span>{post.category}</span>
            <span>/</span>
            <span className="max-w-[420px] truncate text-white" title={post.title}>{post.title}</span>
          </nav>

          <div className="mt-14 max-w-5xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-white/55">{post.category}</p>
            <h1 className="text-[clamp(2.5rem,6vw,5.4rem)] font-black leading-[0.98] tracking-[-0.055em]">
              {post.title}
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-white/70">
              <div className="flex items-center gap-3">
                <img src="/logo-mark.svg" alt="Gurudarshan D Hegde" className="h-10 w-10 rounded-full object-cover" />
                <span className="font-bold text-white">Gurudarshan D Hegde</span>
              </div>
              <span>{publishedDate}</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="relative -mt-8 overflow-hidden rounded-sm md:-mt-12">
          <img src={post.image} alt="" className="h-[300px] w-full object-cover md:h-[520px]" />
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-[240px_minmax(0,720px)_1fr] lg:py-20">
          <aside className="hidden lg:block">
            <div className="sticky top-8 border-t border-black/20 pt-5">
              <p className="text-xs font-black uppercase tracking-[0.18em]">On this page</p>
              <nav className="mt-5 space-y-3 text-sm text-black/60">
                <a className="block hover:text-black" href="#overview">Overview</a>
                <a className="block hover:text-black" href="#strategy">Core strategy</a>
                <a className="block hover:text-black" href="#takeaways">Key takeaways</a>
              </nav>
            </div>
          </aside>

          <div className="min-w-0">
            <p className="text-xl leading-9 text-black/65 md:text-2xl md:leading-10">{post.excerpt}</p>

            <div className="mt-12 space-y-12 text-[17px] leading-8 text-black/75">
              <section id="overview">
                <h2 className="mb-5 text-3xl font-black tracking-tight text-black">Why this matters now</h2>
                <p>
                  Search is becoming more contextual, more visual and more selective. Strong results are no longer
                  driven only by keyword placement; they come from clear expertise, useful structure and a brand that
                  search systems can understand consistently.
                </p>
              </section>

              <section id="strategy">
                <h2 className="mb-5 text-3xl font-black tracking-tight text-black">A practical strategy</h2>
                <p>
                  Start with the real customer question, then organize the answer around a clear hierarchy. Combine
                  original insight with direct, scannable sections that make the next step obvious for every reader.
                </p>
                <blockquote className="my-8 border-l-4 border-black pl-6 text-2xl font-bold leading-9 text-black">
                  Build for people first. When the experience is useful and the information is structured, search visibility follows.
                </blockquote>
              </section>

              <section id="takeaways">
                <h2 className="mb-5 text-3xl font-black tracking-tight text-black">Key takeaways</h2>
                <ul className="space-y-3">
                  <li className="border-b border-black/10 pb-3">Understand the complete search intent behind every topic.</li>
                  <li className="border-b border-black/10 pb-3">Create clear, evidence-led sections that answer questions directly.</li>
                  <li className="border-b border-black/10 pb-3">Connect related content into a strong and consistent brand ecosystem.</li>
                  <li>Measure outcomes and refine the strategy continuously.</li>
                </ul>
              </section>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-8 border-t border-black/20 pt-5">
              <p className="text-xs font-black uppercase tracking-[0.18em]">Share</p>
              <div className="mt-5 flex gap-2">
                {["in", "x", "copy"].map((label) => (
                  <button key={label} className="grid h-10 w-10 place-items-center rounded-full border border-black/20 text-xs font-bold uppercase transition hover:bg-black hover:text-white" type="button">
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="border-t border-black/10 bg-white">
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-4xl font-black tracking-[-0.04em]">Related resources</h2>
            <a href="/blog" className="hidden text-sm font-bold underline underline-offset-4 sm:block">View all</a>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <a key={item.id} href={`/blog/${item.slug}`} className="group">
                <div className="overflow-hidden bg-[#ddd]">
                  <img src={item.image} alt="" className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <p className="mt-5 text-xs font-black uppercase tracking-[0.16em] text-black/45">{item.category}</p>
                <h3 className="mt-2 text-xl font-black leading-tight">{item.title}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
