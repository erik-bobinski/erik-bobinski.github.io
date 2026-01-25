import { Link } from "@tanstack/react-router";
import type { Post } from "../../lib/posts";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Link to="/posts/$slug" params={{ slug: post.slug }} className="post-card ascii-card">
      <h3 className="post-card-title">{post.title}</h3>
      <time className="post-card-date">{formatDate(post.date)}</time>
      {post.description && (
        <p className="post-card-description">{post.description}</p>
      )}
    </Link>
  );
}
