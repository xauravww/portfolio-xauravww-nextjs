import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import { ActionLink, Card, Chip } from "@/components/site/MacUI";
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
    <SiteShell appId="blogs" title="Blog Posts">
      <div className="p-4 sm:p-6 md:p-7">
        <header className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
            Writing
          </p>
          <h1 className="mt-1 text-[28px] font-bold leading-tight tracking-tight text-white sm:text-[34px]">
            Notes on web development, backend systems, and building things.
          </h1>
          <p className="mt-3 text-[14px] leading-6 text-white/60">
            Practical lessons from shipping full-stack apps, APIs, automations,
            and side projects. Published on my Hashnode blog.
          </p>
          <div className="mt-4">
            <ActionLink href="https://xauravww.hashnode.dev" variant="accent" external>
              Read all posts on Hashnode <span aria-hidden="true">↗</span>
            </ActionLink>
          </div>
        </header>

        {posts.length > 0 ? (
          <section
            aria-label="Latest articles"
            className="mt-6 grid gap-4 md:grid-cols-2"
          >
            {posts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-white/[0.07] bg-white/[0.06] transition-colors hover:border-white/[0.14]"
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

                <div className="flex flex-1 flex-col p-4">
                  {post.tags?.length > 0 && (
                    <ul className="mb-2.5 flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
                        <li key={tag.slug}>
                          <Chip className="px-2 py-0.5 text-[11px] text-[#9BD8FF]">
                            {tag.name}
                          </Chip>
                        </li>
                      ))}
                    </ul>
                  )}

                  <h2 className="text-[15.5px] font-semibold leading-snug tracking-tight text-white">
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
                    <p className="mt-2 text-[13px] leading-6 text-white/60">
                      {post.brief}
                    </p>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-4 text-[12px] text-white/40">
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
          <section className="mt-6">
            <Card>
              <div className="p-4 sm:p-5">
                <h2 className="text-[18px] font-semibold tracking-tight text-white">
                  Latest posts are on Hashnode
                </h2>
                <p className="mt-2 max-w-xl text-[13.5px] leading-6 text-white/65">
                  The feed could not be loaded right now, but you can read every
                  article directly on my blog.
                </p>
                <div className="mt-4">
                  <ActionLink href="https://xauravww.hashnode.dev" variant="accent" external>
                    Visit xauravww.hashnode.dev <span aria-hidden="true">↗</span>
                  </ActionLink>
                </div>
              </div>
            </Card>
          </section>
        )}
      </div>
    </SiteShell>
  );
}
