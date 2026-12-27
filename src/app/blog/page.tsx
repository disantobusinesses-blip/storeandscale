import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, SITE } from "@/lib/seo";
import PageHeader from "@/components/page-header";
import PageCta from "@/components/page-cta";
import PostCard from "@/components/blog/post-card";
import { getPosts } from "@/lib/blog";
import { ORG_ID } from "@/lib/business";

export const revalidate = 600;

export const metadata: Metadata = pageMetadata({
  title: "Blog: Shopify, Websites and Growth Tips",
  description: "Practical guides for Australian business owners on Shopify stores, custom websites, content and Meta ad creatives, written by the Store & Scale team.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Store & Scale Blog",
    url: `${SITE}/blog`,
    publisher: { "@id": ORG_ID },
    blogPost: posts.slice(0, 20).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE}/blog/${p.slug}`,
      datePublished: p.published_at,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader
        eyebrow="Blog"
        title="Build it. Then grow it."
        intro="Straight answers on Shopify stores, websites, content and ads, written for Australian business owners."
        cta={false}
      />
      <section aria-labelledby="latest-posts" className="bg-bone px-5 pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <h2 id="latest-posts" className="sr-only">
            Latest posts
          </h2>
          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <PostCard key={p.slug} post={p} headingLevel="h3" eager={i < 3} main={i === 0} />
              ))}
            </div>
          ) : (
            <div className="rounded-[32px] border border-[#e2d9cc] bg-white p-10 text-center sm:p-14">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">Coming soon</p>
              <p className="font-display mt-4 text-4xl uppercase leading-none text-ink">First posts are on the way.</p>
              <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">
                In the meantime, see what we have built or tell us what you need.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4 font-semibold">
                <Link href="/work" className="text-espresso underline underline-offset-4">
                  See our work
                </Link>
                <Link href="/quote" className="text-espresso underline underline-offset-4">
                  Get a quote
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
      <PageCta />
    </>
  );
}
