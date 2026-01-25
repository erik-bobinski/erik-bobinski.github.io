import { createFileRoute, Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { getPostBySlug } from "../../lib/posts";

export const Route = createFileRoute("/posts/$slug")({
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <>
        <Link to="/posts" className="inline-block mb-6 text-muted text-sm hover:text-accent">
          ← Back to posts
        </Link>
        <h1 className="mb-2">Post Not Found</h1>
        <hr />
        <p>The post you're looking for doesn't exist.</p>
      </>
    );
  }

  const formatDate = (dateString: string) => {
    // Append T00:00:00 to parse as local time instead of UTC
    const date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      <Link to="/posts" className="inline-block mb-6 text-muted text-sm hover:text-accent">
        ← Back to posts
      </Link>
      <h1 className="mb-2">{post.title}</h1>
      <div className="mb-8 pb-4 border-b border-border">
        <time className="text-muted text-sm">{formatDate(post.date)}</time>
      </div>
      <article className="post-content">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </article>
    </>
  );
}
