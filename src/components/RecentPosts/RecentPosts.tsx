import { getRecentPosts } from "../../lib/posts";
import PostCard from "../PostCard/PostCard";

export default function RecentPosts() {
  const recentPosts = getRecentPosts(3);

  if (recentPosts.length === 0) {
    return (
      <section id="recent-posts" className="mb-12">
        <h2 className="mb-6">Recent Posts</h2>
        <div className="ascii-card text-muted italic">
          <p className="m-0">No posts yet. Check back soon!</p>
        </div>
      </section>
    );
  }

  return (
    <section id="recent-posts" className="mb-12">
      <h2 className="mb-6">Recent Posts</h2>
      <div className="flex flex-col gap-4">
        {recentPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
