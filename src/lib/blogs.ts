export interface HashnodePost {
  id: string;
  title: string;
  brief: string;
  slug: string;
  url: string;
  coverImage: {
    url: string;
  };
  publishedAt: string;
  readTimeInMinutes: number;
  content: string;
  tags: { name: string; slug: string }[];
}

function extractTag(xml: string, tag: string): string {
  const match =
    xml.match(
      new RegExp(
        `<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`,
        "i"
      )
    ) ||
    xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? match[1].trim() : "";
}

function extractEnclosureUrl(xml: string): string {
  const match = xml.match(/<enclosure[^>]+url="([^"]+)"/i);
  return match ? match[1] : "";
}

function extractCategories(xml: string): { name: string; slug: string }[] {
  const tags: { name: string; slug: string }[] = [];
  const regex =
    /<category><!\[CDATA\[(.*?)\]\]><\/category>|<category>(.*?)<\/category>/gi;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    const name = (match[1] || match[2]).trim();
    tags.push({ name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") });
  }
  return tags;
}

function estimateReadTime(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const words = text.split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function extractSlug(url: string): string {
  return url.split("/").pop() || "";
}

// Strip dangerous nodes/attrs from RSS article HTML before it is rendered
// via dangerouslySetInnerHTML in the in-app Safari reader.
function sanitizeHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, "")
    .replace(/\son\w+\s*=\s*'[^']*'/gi, "")
    .replace(/\son\w+\s*=\s*[^\s>]+/gi, "")
    .replace(/javascript:/gi, "");
}

export async function getHashnodePosts(limit = 6): Promise<HashnodePost[]> {
  const username = process.env.HASHNODE_USERNAME || "xauravww";
  const rssUrl = `https://${username}.hashnode.dev/rss.xml`;

  const response = await fetch(rssUrl, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`RSS feed error: ${response.status}`);
  }

  const xml = await response.text();
  const items = xml.split("<item>").slice(1);

  return items.slice(0, limit).map((item) => {
    const url = extractTag(item, "link");
    const content = extractTag(item, "content:encoded");
    const tags = extractCategories(item);

    return {
      id: extractTag(item, "guid") || url,
      title: extractTag(item, "title"),
      brief: extractTag(item, "description"),
      slug: extractSlug(url),
      url,
      coverImage: {
        url: extractEnclosureUrl(item),
      },
      publishedAt: extractTag(item, "pubDate"),
      readTimeInMinutes: estimateReadTime(
        content || extractTag(item, "description")
      ),
      content: sanitizeHtml(content),
      tags,
    };
  });
}
