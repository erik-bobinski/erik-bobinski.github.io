import { createFileRoute } from "@tanstack/react-router";
import { getAllPosts } from "../../lib/posts";
import PostCard from "../../components/PostCard/PostCard";

export const Route = createFileRoute("/posts/")({
  component: PostsPage,
});

function PostsPage() {
  const posts = getAllPosts();

  return (
    <>
      <h1 className="mb-2">Posts</h1>
      <hr />
      <section className="mb-12">
        {posts.length === 0 ? (
          <div className="ascii-card text-muted italic">
            <p className="m-0">No posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
