const postFiles = import.meta.glob("../content/posts/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

export interface Post {
  title: string;
  date: string;
  description: string;
  slug: string;
  content: string;
}

// Simple browser-compatible frontmatter parser
function parseFrontmatter(content: string): { data: Record<string, string>; content: string } {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return { data: {}, content };
  }

  const frontmatterBlock = match[1];
  const body = match[2];

  const data: Record<string, string> = {};
  const lines = frontmatterBlock.split("\n");

  for (const line of lines) {
    const colonIndex = line.indexOf(":");
    if (colonIndex !== -1) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();
      // Remove surrounding quotes if present
      if ((value.startsWith('"') && value.endsWith('"')) || 
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      data[key] = value;
    }
  }

  return { data, content: body };
}

export function getAllPosts(): Post[] {
  return Object.entries(postFiles)
    .map(([path, content]) => {
      const { data, content: body } = parseFrontmatter(content);
      // Extract slug from filename if not in frontmatter
      const filename = path.split("/").pop()?.replace(".md", "") || "";
      return {
        title: data.title || filename,
        date: data.date || "",
        description: data.description || "",
        slug: data.slug || filename,
        content: body,
      } as Post;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getRecentPosts(count: number): Post[] {
  return getAllPosts().slice(0, count);
}
