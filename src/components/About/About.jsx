import React from 'react';
import './About.css';
import { useTheme } from '../../App';

export default function About() {
    const { isDarkMode } = useTheme();

    return (
        <section className={`about-container ${isDarkMode ? '' : 'light'}`}>
            <h2>What I do</h2>
            <p>I'm a Computer Engineer graduate from <a className="stevens-link" href="https://stevens.edu" target="_blank">Stevens Institute of Technology</a> c/o 2025. My primary area of interest is Software Engineering. I work on web developement and systems-level projects. On the side, I have a passion for modding video games in any way I can: Using open source tools to boot custom firmware onto gaming consoles, modifying game assets, even developing my own open source tools to streamline these processes, are all up my alley. Feel free to take a look at what I know and what I've done.</p>

            <h2 className="skills-title">What I Know</h2>
            <div className="skills-container">
                <h3>Programming Languages</h3>
                <div className="languages-container">
                    <img className={`typescript logo ${isDarkMode ? '' : 'light'}`} src="src/assets/typescript.svg" title="TypeScript" />
                    <img className={`javascript logo ${isDarkMode ? '' : 'light'}`} src="src/assets/javascript.svg" title="JavaScript" />
                    <img className={`go logo ${isDarkMode ? '' : 'light'}`} src="src/assets/go.png" title="Go" />
                    <img className={`go logo ${isDarkMode ? '' : 'light'}`} src="src/assets/python.svg" title="Python" />
                    <img className={`sql logo ${isDarkMode ? '' : 'light'}`} src="src/assets/sql.png" title="Sql" />
                    <img className={`c logo ${isDarkMode ? '' : 'light'}`} src="src/assets/C.svg" title="C" />
                    <img className={`rust logo ${isDarkMode ? '' : 'light'}`} src="src/assets/rust.svg" title="Rust" />
                    <img className={`java logo ${isDarkMode ? '' : 'light'}`} src="src/assets/java.svg" title="Java" />
                    <img className={`html logo ${isDarkMode ? '' : 'light'}`} src="src/assets/html.svg" title="HTML" />
                    <img className={`css logo ${isDarkMode ? '' : 'light'}`} src="src/assets/css.svg" title="CSS" />
                </div>
                <h3>Technologies/Frameworks</h3>
                <div className="tech-container">
                    <img className={`react logo ${isDarkMode ? '' : 'light'}`} src="src/assets/react.svg" title="React" />
                    <img className={`angular logo ${isDarkMode ? '' : 'light'}`} src="src/assets/angular.svg" title="Angular" />
                    <img className={`tailwindcss logo ${isDarkMode ? '' : 'light'}`} src="src/assets/tailwindcss.svg" title="TailwindCSS" />
                    <img className={`nodejs logo ${isDarkMode ? '' : 'light'}`} src="src/assets/nodejs.svg" title="Node.js" />
                    <img className={`docker logo ${isDarkMode ? '' : 'light'}`} src="src/assets/docker.webp" title="Docker" />
                    <img className={`spring logo ${isDarkMode ? '' : 'light'}`} src="src/assets/spring.svg" title="Spring Boot" />
                    <img className={`mongodb logo ${isDarkMode ? '' : 'light'}`} src="src/assets/mongodb.svg" title="MongoDB" />
                    <img className={`postman logo ${isDarkMode ? '' : 'light'}`} src="src/assets/postman.svg" title="Postman" />
                </div>
            </div>
        </section>
    );
}