import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/seo";
import { BUSINESS, FOUNDER_ID, ORG_ID } from "@/lib/business";
import PageCta from "@/components/page-cta";
import PostCard from "@/components/blog/post-card";
import { faqEntries, formatDate, getPost, getPosts, getRelated } from "@/lib/blog";

export const revalidate = 600;
export const dynamicParams = true;

const FALLBACK_IMAGE = `${SITE}/opengraph-image.png`;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found", robots: { index: false } };
  const title = post.meta_title || post.title;
  const description = post.meta_description || post.excerpt || undefined;
  const url = `${SITE}/blog/${post.slug}`;
  const image = post.featured_image || FALLBACK_IMAGE;
  return {
    // Meta titles are written to length already, so skip the "| Store & Scale" suffix.
    title: { absolute: title },
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      siteName: "Store & Scale",
      title,
      description,
      locale: "en_AU",
      publishedTime: post.published_at,
      modifiedTime: post.updated_at,
      authors: [post.author],
      images: [{ url: image, width: 1200, height: 630, alt: post.featured_image_alt || post.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const url = `${SITE}/blog/${post.slug}`;
  const image = post.featured_image || FALLBACK_IMAGE;
  const faqs = faqEntries(post.faq_schema);
  const related = await getRelated(post.slug, post.category);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.meta_description || post.excerpt || undefined,
      image: [image],
      datePublished: post.published_at,
      dateModified: post.updated_at,
      author:
        post.author === BUSINESS.founder
          ? { "@type": "Person", "@id": FOUNDER_ID, name: post.author, url: `${SITE}/about` }
          : { "@type": "Person", name: post.author },
      publisher: { "@id": ORG_ID },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      keywords: post.tags.length ? post.tags.join(", ") : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    ...(faqs.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
          },
        ]
      : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="bg-bone px-5 pb-20 pt-32 sm:pt-40">
        <header className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm font-medium text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-espresso">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/blog" className="hover:text-espresso">Blog</Link>
              </li>
            </ol>
          </nav>
          {post.category && <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-clay">{post.category}</p>}
          <h1 className="font-display mt-4 text-4xl uppercase leading-[0.92] text-ink sm:text-6xl">{post.title}</h1>
          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-muted-foreground">
            <span>
              By{" "}
              {post.author === BUSINESS.founder ? (
                <Link href="/about" className="font-medium text-espresso underline decoration-clay underline-offset-4">
                  {post.author}
                </Link>
              ) : (
                post.author
              )}
            </span>
            <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
            {post.reading_time && <span>{post.reading_time}</span>}
          </p>
        </header>

        {post.featured_image && (
          <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[28px] bg-sand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.featured_image}
              alt={post.featured_image_alt || post.title}
              width={1200}
              height={630}
              loading="eager"
              fetchPriority="high"
              className="aspect-[1200/630] h-auto w-full object-cover"
            />
          </div>
        )}

        {/* Post bodies are raw HTML written in Supabase; styled by .post-body in globals.css. */}
        <div className="post-body mx-auto mt-12 max-w-3xl" dangerouslySetInnerHTML={{ __html: post.content }} />

        <aside className="mx-auto mt-14 max-w-3xl rounded-[28px] bg-espresso p-8 text-bone sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sand">Need a hand?</p>
          <p className="font-display mt-3 text-3xl uppercase leading-none sm:text-4xl">Get a fixed quote in under a minute.</p>
          <p className="mt-4 max-w-xl text-[#e8dccb]">Shopify stores from AUD $1,999 + GST. Custom websites from AUD $1,999 + GST.</p>
          <Link href="/quote" className="mt-7 inline-block rounded-full bg-bone px-7 py-3.5 font-semibold text-espresso transition-colors hover:bg-sand">
            Get my quote
          </Link>
        </aside>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-posts" className="bg-bone px-5 pb-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="related-posts" className="font-display text-3xl uppercase text-ink sm:text-4xl">Keep reading</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}
      <PageCta />
    </>
  );
}
