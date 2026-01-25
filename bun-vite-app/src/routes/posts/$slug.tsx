import { createFileRoute, Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { getPostBySlug } from "../../lib/posts";
import "./posts.css";

export const Route = createFileRoute("/posts/$slug")({
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <>
        <Link to="/posts" className="back-link">
          ← Back to posts
        </Link>
        <h1>Post Not Found</h1>
        <hr />
        <p>The post you're looking for doesn't exist.</p>
      </>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      <Link to="/posts" className="back-link">
        ← Back to posts
      </Link>
      <h1>{post.title}</h1>
      <div className="post-meta">
        <time>{formatDate(post.date)}</time>
      </div>
      <article className="post-content">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </article>
    </>
  );
}
