import Link from "next/link";
import { formatDate, type PostCard as Card } from "@/lib/blog";

export default function PostCard({ post, headingLevel = "h2", eager = false, main = false }: { post: Card; headingLevel?: "h2" | "h3"; eager?: boolean; main?: boolean }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[#e2d9cc] bg-white transition-shadow hover:shadow-[0_30px_60px_-40px_rgba(71,49,38,0.55)]">
      <div className="relative aspect-[1200/630] overflow-hidden bg-sand">
        {post.featured_image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.featured_image}
            alt={post.featured_image_alt || post.title}
            width={1200}
            height={630}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={main ? "high" : undefined}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div aria-hidden className="absolute inset-0 flex items-center justify-center bg-espresso">
            <span className="font-display text-3xl uppercase text-bone">
              Store <span className="text-clay">&amp;</span> Scale
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap gap-x-3 text-xs font-semibold uppercase tracking-[0.14em] text-clay">
          {post.category && <span>{post.category}</span>}
          <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
        </p>
        <Heading className="font-display mt-3 text-2xl uppercase leading-[0.95] text-ink">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </Heading>
        {post.excerpt && <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">{post.excerpt}</p>}
        {post.reading_time && <p className="mt-auto pt-5 text-sm font-medium text-muted-foreground">{post.reading_time}</p>}
      </div>
    </article>
  );
}
