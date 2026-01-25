import "./App.css";
import Sidebar from "./components/Sidebar/Sidebar";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Blog from "./components/Blog/Blog";

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <h1>Home</h1>
        <hr />
        <About />
        <Projects />
        <Blog />
      </main>
    </div>
  );
}
