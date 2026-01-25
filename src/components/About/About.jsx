import "./About.css";

export default function About() {
  return (
    <section id="about" className="section">
      <h2>About</h2>
      <article className="prose">
        <p>
          I&apos;m a Computer Engineer graduate from{" "}
          <a href="https://stevens.edu" target="_blank" rel="noopener noreferrer">
            Stevens Institute of Technology
          </a>{" "}
          c/o 2025. My primary area of interest is Software Engineering. I work on
          web development and systems-level projects.
        </p>
        <p>
          On the side, I have a passion for modding video games in any way I can:
          using open source tools to boot custom firmware onto gaming consoles,
          modifying game assets, and even developing my own open source tools to
          streamline these processes.
        </p>
      </article>
    </section>
  );
}
