import { Link } from "@tanstack/react-router";
import type { Post } from "../../lib/posts";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formatDate = (dateString: string) => {
    // Append T00:00:00 to parse as local time instead of UTC
    const date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Link
      to="/posts/$slug"
      params={{ slug: post.slug }}
      className="ascii-card block no-underline text-inherit group"
    >
      <h3 className="text-lg font-bold m-0 mb-2 group-hover:text-accent transition-colors">
        {post.title}
      </h3>
      <time className="block text-xs text-muted mb-2">{formatDate(post.date)}</time>
      {post.description && (
        <p className="text-sm text-muted m-0 leading-relaxed">{post.description}</p>
      )}
    </Link>
  );
}
