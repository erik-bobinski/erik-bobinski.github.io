import { createFileRoute } from "@tanstack/react-router";
import { getAllPosts } from "../../lib/posts";
import PostCard from "../../components/PostCard/PostCard";
import "./posts.css";

export const Route = createFileRoute("/posts/")({
  component: PostsPage,
});

function PostsPage() {
  const posts = getAllPosts();

  return (
    <>
      <h1>Posts</h1>
      <hr />
      <section className="posts-list">
        {posts.length === 0 ? (
          <div className="no-posts ascii-card">
            <p>No posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
