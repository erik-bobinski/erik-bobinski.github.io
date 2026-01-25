import { createFileRoute } from "@tanstack/react-router";
import About from "../components/About/About";
import RecentPosts from "../components/RecentPosts/RecentPosts";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <h1 className="mb-2">Home</h1>
      <hr />
      <About />
      <RecentPosts />
    </>
  );
}
