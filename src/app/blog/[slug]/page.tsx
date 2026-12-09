import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { ArrowUpRightIcon } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | D's Aqua Beauty Salon" };
  }
  return {
    title: `${post.title} | D's Aqua Beauty Salon`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    2
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1">
        {/* Article Header */}
        <section className="bg-[#0D0D0D] pb-14 pt-28 text-[#FAF8F5] sm:pb-20 sm:pt-36">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#FAEA9A]/80 transition-colors hover:text-[#FAEA9A]"
            >
              <span>← Back to Journal</span>
            </Link>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-7 bg-[#BF994A]" />
              <p className="eyebrow text-[#FAEA9A]">
                {post.index} · {post.category} · {post.readTime}
              </p>
            </div>

            <h1 className="font-editorial mt-4 text-3xl font-normal leading-[1.1] sm:text-5xl">
              {post.title}
            </h1>
          </div>
        </section>

        {/* Featured Image */}
        <section className="bg-[#FAF8F5] pt-10 sm:pt-14">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F1EDE6]">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* Article Body */}
        <article className="bg-[#FAF8F5] py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <div className="space-y-5 text-base leading-[1.85] text-[#2F2D29]">
              {post.intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-12 space-y-12 border-t border-[#141414]/10 pt-10">
              {post.sections.map((section, idx) => (
                <section key={section.heading ?? idx} className="space-y-4">
                  {section.heading && (
                    <h2 className="font-editorial text-2xl font-normal text-[#141414] sm:text-3xl">
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraphs?.map((para) => (
                    <p
                      key={para}
                      className="text-sm leading-[1.85] text-[#5C574F] sm:text-base"
                    >
                      {para}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2.5 border-l border-[#BF994A]/50 pl-5 text-sm leading-relaxed text-[#2F2D29] sm:text-base">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {section.subsections && (
                    <div className="mt-6 space-y-6">
                      {section.subsections.map((sub) => (
                        <div
                          key={sub.title}
                          className="border-t border-[#141414]/10 pt-5"
                        >
                          <h3 className="font-editorial text-xl font-normal text-[#141414]">
                            {sub.title}
                          </h3>
                          {sub.paragraphs?.map((para) => (
                            <p
                              key={para}
                              className="mt-2 text-sm leading-[1.8] text-[#5C574F] sm:text-base"
                            >
                              {para}
                            </p>
                          ))}
                          {sub.bullets && (
                            <ul className="mt-3 space-y-2 border-l border-[#BF994A]/40 pl-4 text-sm text-[#5C574F]">
                              {sub.bullets.map((b) => (
                                <li key={b}>{b}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* FAQs */}
            {post.faqs && post.faqs.length > 0 && (
              <section className="mt-14 border-t border-[#141414]/10 pt-10">
                <p className="eyebrow text-[#80622F]">
                  Frequently Asked Questions
                </p>
                <div className="mt-6 divide-y divide-[#141414]/10 border-y border-[#141414]/10">
                  {post.faqs.map((faq) => (
                    <div key={faq.question} className="py-5">
                      <h3 className="font-editorial text-lg font-normal text-[#141414] sm:text-xl">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C574F]">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Closing CTA Card */}
            <div className="mt-14 bg-[#0D0D0D] p-8 text-[#FAF8F5] sm:p-10">
              <p className="eyebrow text-[#BF994A]">D&apos;s Aqua Salon · Hennur</p>
              <h2 className="font-editorial mt-2 text-2xl font-normal sm:text-3xl">
                {post.closing.heading}
              </h2>
              {post.closing.paragraphs.map((p) => (
                <p
                  key={p}
                  className="mt-3 text-sm leading-relaxed text-[#FAF8F5]/75"
                >
                  {p}
                </p>
              ))}
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  href={post.closing.ctaHref}
                  className="inline-flex items-center gap-2 bg-[#BF994A] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0D0D0D] transition-colors hover:bg-[#FAEA9A]"
                >
                  <span>{post.closing.ctaLabel}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="link-underline pb-0.5 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F5]/80 hover:text-[#FAEA9A]"
                >
                  Explore Menu
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Related Guides */}
        <section className="border-t border-[#141414]/10 bg-[#F1EDE6] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-editorial text-2xl text-[#141414] sm:text-3xl">
                More from the Journal
              </h2>
              <Link
                href="/blog"
                className="link-underline text-[11px] uppercase tracking-[0.22em] text-[#80622F]"
              >
                All Articles
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group border border-[#141414]/10 bg-[#FAF8F5] p-6 transition-colors hover:border-[#BF994A]"
                >
                  <p className="eyebrow text-[#80622F]">
                    {rel.index} · {rel.category}
                  </p>
                  <h3 className="font-editorial mt-2 text-xl text-[#141414] group-hover:text-[#80622F]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C574F]">{rel.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
