import "./About.css";
import { useTheme } from "../../App";
import typescriptIcon from "/icons/typescript.svg";
import javascriptIcon from "/icons/javascript.svg";
import pythonIcon from "/icons/python.svg";
import sqlIcon from "/icons/sql.png";
import rustIcon from "/icons/rust.svg";
import htmlIcon from "/icons/html.svg";
import cssIcon from "/icons/css.svg";
import nextjsIcon from "/icons/nextjs.svg";
import reactIcon from "/icons/react.svg";
import tailwindIcon from "/icons/tailwindcss.svg";
import nodejsIcon from "/icons/nodejs.svg";
import postgresIcon from "/icons/postgres.svg";
import dockerIcon from "/icons/docker.webp";
import mongodbIcon from "/icons/mongodb.svg";

export default function About() {
  const { isDarkMode } = useTheme();

  return (
    <section
      id="about"
      className={`about-container ${isDarkMode ? "" : "light"}`}
    >
      <h2>What I do</h2>
      <p>
        I&apos;m a Computer Engineer graduate from{" "}
        <a className="stevens-link" href="https://stevens.edu" target="_blank">
          Stevens Institute of Technology
        </a>{" "}
        c/o 2025. My primary area of interest is Software Engineering. I work on
        web developement and systems-level projects. On the side, I have a
        passion for modding video games in any way I can: Using open source
        tools to boot custom firmware onto gaming consoles, modifying game
        assets, even developing my own open source tools to streamline these
        processes, are all up my alley. Feel free to take a look at what I know
        and what I&apos;ve done.
      </p>

      <h2 id="skills" className="skills-title">
        What I Know
      </h2>
      <div className="skills-container">
        <h3>Programming Languages</h3>
        <div className="languages-container">
          <img
            className={`typescript logo ${isDarkMode ? "" : "light"}`}
            src={typescriptIcon}
            title="TypeScript"
          />
          <img
            className={`javascript logo ${isDarkMode ? "" : "light"}`}
            src={javascriptIcon}
            title="JavaScript"
          />
          <img
            className={`python logo ${isDarkMode ? "" : "light"}`}
            src={pythonIcon}
            title="Python"
          />
          <img
            className={`sql logo ${isDarkMode ? "" : "light"}`}
            src={sqlIcon}
            title="Sql"
          />
          <img
            className={`rust logo ${isDarkMode ? "" : "light"}`}
            src={rustIcon}
            title="Rust"
          />
          <img
            className={`html logo ${isDarkMode ? "" : "light"}`}
            src={htmlIcon}
            title="HTML"
          />
          <img
            className={`css logo ${isDarkMode ? "" : "light"}`}
            src={cssIcon}
            title="CSS"
          />
        </div>
        <h3>Technologies/Frameworks</h3>
        <div className="tech-container">
          <img
            className={`nextjs logo ${isDarkMode ? "" : "light"}`}
            src={nextjsIcon}
            title="Next.js"
          />
          <img
            className={`react logo ${isDarkMode ? "" : "light"}`}
            src={reactIcon}
            title="React"
          />
          <img
            className={`tailwindcss logo ${isDarkMode ? "" : "light"}`}
            src={tailwindIcon}
            title="TailwindCSS"
          />
          <img
            className={`nodejs logo ${isDarkMode ? "" : "light"}`}
            src={nodejsIcon}
            title="Node.js"
          />
          <img
            className={`postgres logo ${isDarkMode ? "" : "light"}`}
            src={postgresIcon}
            title="PostgreSQL"
          />
          <img
            className={`docker logo ${isDarkMode ? "" : "light"}`}
            src={dockerIcon}
            title="Docker"
          />
          <img
            className={`mongodb logo ${isDarkMode ? "" : "light"}`}
            src={mongodbIcon}
            title="MongoDB"
          />
        </div>
      </div>
    </section>
  );
}
