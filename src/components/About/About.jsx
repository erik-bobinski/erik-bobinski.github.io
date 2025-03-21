import React from "react";
import "./About.css";
import { useTheme } from "../../App";
import typescriptIcon from "../../assets/icons/typescript.svg";
import javascriptIcon from "../../assets/icons/javascript.svg";
import goIcon from "../../assets/icons/go.png";
import pythonIcon from "../../assets/icons/python.svg";
import sqlIcon from "../../assets/icons/sql.png";
import cIcon from "../../assets/icons/C.svg";
import rustIcon from "../../assets/icons/rust.svg";
import javaIcon from "../../assets/icons/java.svg";
import htmlIcon from "../../assets/icons/html.svg";
import cssIcon from "../../assets/icons/css.svg";
import reactIcon from "../../assets/icons/react.svg";
import angularIcon from "../../assets/icons/angular.svg";
import tailwindIcon from "../../assets/icons/tailwindcss.svg";
import nodejsIcon from "../../assets/icons/nodejs.svg";
import postgresIcon from "../../assets/icons/postgres.svg";
import dockerIcon from "../../assets/icons/docker.webp";
import springIcon from "../../assets/icons/spring.svg";
import mongodbIcon from "../../assets/icons/mongodb.svg";

export default function About() {
    const { isDarkMode } = useTheme();

    return (
        <section
            id="about"
            className={`about-container ${isDarkMode ? "" : "light"}`}
        >
            <h2>What I do</h2>
            <p>
                I'm a Computer Engineer graduate from{" "}
                <a
                    className="stevens-link"
                    href="https://stevens.edu"
                    target="_blank"
                >
                    Stevens Institute of Technology
                </a>{" "}
                c/o 2025. My primary area of interest is Software Engineering. I
                work on web developement and systems-level projects. On the
                side, I have a passion for modding video games in any way I can:
                Using open source tools to boot custom firmware onto gaming
                consoles, modifying game assets, even developing my own open
                source tools to streamline these processes, are all up my alley.
                Feel free to take a look at what I know and what I've done.
            </p>

            <h2 id="skills" className="skills-title">
                What I Know
            </h2>
            <div className="skills-container">
                <h3>Programming Languages</h3>
                <div className="languages-container">
                    <img
                        className={`typescript logo ${
                            isDarkMode ? "" : "light"
                        }`}
                        src={typescriptIcon}
                        title="TypeScript"
                    />
                    <img
                        className={`javascript logo ${
                            isDarkMode ? "" : "light"
                        }`}
                        src={javascriptIcon}
                        title="JavaScript"
                    />
                    <img
                        className={`go logo ${isDarkMode ? "" : "light"}`}
                        src={goIcon}
                        title="Go"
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
                        className={`c logo ${isDarkMode ? "" : "light"}`}
                        src={cIcon}
                        title="C"
                    />
                    <img
                        className={`rust logo ${isDarkMode ? "" : "light"}`}
                        src={rustIcon}
                        title="Rust"
                    />
                    <img
                        className={`java logo ${isDarkMode ? "" : "light"}`}
                        src={javaIcon}
                        title="Java"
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
                        className={`react logo ${isDarkMode ? "" : "light"}`}
                        src={reactIcon}
                        title="React"
                    />
                    <img
                        className={`angular logo ${isDarkMode ? "" : "light"}`}
                        src={angularIcon}
                        title="Angular"
                    />
                    <img
                        className={`tailwindcss logo ${
                            isDarkMode ? "" : "light"
                        }`}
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
                        className={`spring logo ${isDarkMode ? "" : "light"}`}
                        src={springIcon}
                        title="Spring Boot"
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
