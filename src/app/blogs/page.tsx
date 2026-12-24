import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import { getHashnodePosts, type HashnodePost } from "@/lib/blogs";
import { createPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = createPageMetadata({
  title: "Blog",
  description:
    "Articles by Saurav Maheshwari on full-stack development, Node.js, React, APIs, automation, and practical programming lessons.",
  path: "/blogs",
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function formatPostDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : dateFormatter.format(date);
}

export default async function BlogsPage() {
  let posts: HashnodePost[] = [];

  try {
    posts = await getHashnodePosts(12);
  } catch (error) {
    console.error("Error loading blog posts for /blogs:", error);
  }

  return (
    <SiteShell>
      <header className="max-w-3xl">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
          Writing
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
          Notes on web development, backend systems, and building things.
        </h1>
        <p className="mt-5 text-[17px] leading-8 text-white/65">
          Practical lessons from shipping full-stack apps, APIs, automations, and
          side projects. Published on my Hashnode blog.
        </p>
        <div className="mt-7">
          <a
            href="https://xauravww.hashnode.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A84FF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_18px_rgba(10,132,255,0.35)] transition-colors hover:bg-[#0a78e8]"
          >
            Read all posts on Hashnode <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      {posts.length > 0 ? (
        <section aria-label="Latest articles" className="mt-12 grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] shadow-[0_20px_50px_rgba(0,0,0,0.18)] transition-colors hover:border-white/[0.14]"
            >
              {post.coverImage?.url && (
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block aspect-[16/9] overflow-hidden bg-white/[0.04]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.coverImage.url}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              )}

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                {post.tags?.length > 0 && (
                  <ul className="mb-3 flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <li
                        key={tag.slug}
                        className="rounded-full border border-white/[0.06] bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#9BD8FF]"
                      >
                        {tag.name}
                      </li>
                    ))}
                  </ul>
                )}

                <h2 className="text-xl font-semibold leading-snug tracking-tight text-white">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors group-hover:text-[#9BD8FF]"
                  >
                    {post.title}
                  </a>
                </h2>

                {post.brief && (
                  <p className="mt-3 text-[15px] leading-7 text-white/65">
                    {post.brief}
                  </p>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-5 text-[13px] text-white/45">
                  <time dateTime={post.publishedAt}>
                    {formatPostDate(post.publishedAt)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTimeInMinutes} min read</span>
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="mt-12 rounded-3xl border border-white/[0.08] bg-white/[0.035] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white">
            Latest posts are on Hashnode
          </h2>
          <p className="mt-3 max-w-xl text-[16px] leading-8 text-white/65">
            The feed could not be loaded right now, but you can read every
            article directly on my blog.
          </p>
          <a
            href="https://xauravww.hashnode.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0A84FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0a78e8]"
          >
            Visit xauravww.hashnode.dev <span aria-hidden="true">↗</span>
          </a>
        </section>
      )}
    </SiteShell>
  );
}
