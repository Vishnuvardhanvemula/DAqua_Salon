import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { ArrowUpRightIcon } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = {
  title:
    "Journal & Beauty Guides | D's Aqua Beauty Salon For Women, Hennur Bengaluru",
  description:
    "Read expert guides on hair smoothing, hair spas, haircuts, facials, and choosing the best ladies salon in Hennur, Bengaluru.",
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1">
        {/* Editorial Header */}
        <section className="bg-[#0D0D0D] pb-16 pt-28 text-[#FAF8F5] sm:pb-20 sm:pt-36">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#BF994A]" />
              <p className="eyebrow text-[#FAEA9A]">
                D&apos;s Aqua Editorial Journal
              </p>
            </div>
            <h1 className="font-editorial mt-4 text-4xl font-normal leading-[1.06] sm:text-6xl">
              Hair, Skin &amp;{" "}
              <span className="italic text-[#FAEA9A]">Salon Guides</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FAF8F5]/70 sm:text-base">
              Thoughtful guides on hair smoothing, hair spas, facials, and
              everyday self-care at our Hennur, Bengaluru studio.
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="bg-[#FAF8F5] py-14 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EDE6]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="mt-5 flex flex-1 flex-col border-t border-[#141414]/15 pt-4">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#80622F]">
                      <span>
                        {post.index} · {post.category}
                      </span>
                      <span className="text-[#5C574F]">{post.readTime}</span>
                    </div>

                    <h2 className="font-editorial mt-2.5 text-xl font-normal leading-snug text-[#141414] transition-colors group-hover:text-[#80622F] sm:text-2xl">
                      {post.title}
                    </h2>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5C574F]">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#80622F] transition-colors group-hover:text-[#141414]">
                      <span>Read Article</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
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
