import { getRecentPosts } from "../../lib/posts";
import PostCard from "../PostCard/PostCard";
import "./RecentPosts.css";

export default function RecentPosts() {
  const recentPosts = getRecentPosts(3);

  if (recentPosts.length === 0) {
    return (
      <section id="recent-posts" className="section">
        <h2>Recent Posts</h2>
        <div className="no-posts ascii-card">
          <p>No posts yet. Check back soon!</p>
        </div>
      </section>
    );
  }

  return (
    <section id="recent-posts" className="section">
      <h2>Recent Posts</h2>
      <div className="recent-posts-grid">
        {recentPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
