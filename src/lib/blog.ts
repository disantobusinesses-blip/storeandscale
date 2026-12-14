// Blog posts live in the central IAS Supabase project, table storeandscale_posts.
// Read straight from the REST API with the publishable key: row level security
// only returns rows where published = true, so drafts never reach the site.
// Responses are cached and refreshed every 10 minutes (ISR), so pages stay fast.

export type FaqEntry = { question: string; answer: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string | null;
  author: string;
  category: string | null;
  tags: string[];
  reading_time: string | null;
  meta_title: string | null;
  meta_description: string | null;
  featured_image: string | null;
  featured_image_alt: string | null;
  content: string;
  faq_schema: FaqEntry[];
  published_at: string;
  updated_at: string;
};

export type PostCard = Pick<Post, "slug" | "title" | "excerpt" | "category" | "reading_time" | "featured_image" | "featured_image_alt" | "published_at" | "updated_at">;

export const BLOG_REVALIDATE = 600;

const URL = process.env.NEXT_PUBLIC_IAS_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_IAS_SUPABASE_ANON_KEY;
const TABLE = "storeandscale_posts";
const CARD_FIELDS = "slug,title,excerpt,category,reading_time,featured_image,featured_image_alt,published_at,updated_at";

async function query<T>(params: string): Promise<T[]> {
  if (!URL || !KEY) {
    console.warn("BLOG: Supabase env vars missing, showing no posts");
    return [];
  }
  try {
    const res = await fetch(`${URL}/rest/v1/${TABLE}?${params}`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}` },
      next: { revalidate: BLOG_REVALIDATE, tags: ["blog"] },
    });
    if (!res.ok) {
      console.error("BLOG: query failed", res.status, await res.text());
      return [];
    }
    return (await res.json()) as T[];
  } catch (err) {
    console.error("BLOG: query error", err instanceof Error ? err.message : err);
    return [];
  }
}

const published = "published=eq.true";

export function getPosts(limit = 100): Promise<PostCard[]> {
  return query<PostCard>(`select=${CARD_FIELDS}&${published}&order=published_at.desc&limit=${limit}`);
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const rows = await query<Post>(
    `select=slug,title,excerpt,author,category,tags,reading_time,meta_title,meta_description,featured_image,featured_image_alt,content,faq_schema,published_at,updated_at&slug=eq.${slug}&${published}&limit=1`,
  );
  return rows[0] ?? null;
}

export async function getRelated(slug: string, category: string | null, limit = 3): Promise<PostCard[]> {
  const all = await getPosts(30);
  const others = all.filter((p) => p.slug !== slug);
  const same = others.filter((p) => category && p.category === category);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, limit);
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Melbourne" });

/** Normalises faq_schema, which older tables store in a few shapes. */
export function faqEntries(raw: unknown): FaqEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((r) => {
      const o = (r ?? {}) as Record<string, unknown>;
      const question = String(o.question ?? o.q ?? o.name ?? "").trim();
      const answerObj = o.acceptedAnswer as Record<string, unknown> | undefined;
      const answer = String(o.answer ?? o.a ?? answerObj?.text ?? "").trim();
      return { question, answer };
    })
    .filter((f) => f.question && f.answer);
}
