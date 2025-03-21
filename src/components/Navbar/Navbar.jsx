import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { useTheme } from "../../App";

export default function Navbar() {
    // for app-wide theme
    const { isDarkMode, toggleTheme } = useTheme();

    // for state of theme-btn
    const [toggled, setToggled] = useState(true);

    // fn of theme-btn
    const handleClick = () => {
        // toggle the slider button
        setToggled(!toggled);

        // toggle theme for whole app
        toggleTheme();
    };

    return (
        <nav className={`navbar-wrapper ${isDarkMode ? "dark" : "light"}`}>
            <div className="navbar">
                <div className="logo">
                    <a href="#" className="name">
                        &lt;Erik Bobinski /&gt;
                    </a>
                </div>

                <ul className="nav-links">
                    <li>
                        <a className="about" href="#about">
                            About
                        </a>
                    </li>
                    <li>
                        <a className="skills" href="#skills">
                            Skills
                        </a>
                    </li>
                    <li>
                        <a className="projects" href="#projects">
                            Projects
                        </a>
                    </li>
                </ul>

                <div className="theme-btn-wrapper">
                    <img
                        className="theme-icon"
                        src={`src/assets/icons/icon-${
                            isDarkMode ? "dark" : "light"
                        }.png`}
                    ></img>

                    <button
                        className={`theme-btn ${toggled ? "toggled" : ""}`}
                        onClick={handleClick}
                    >
                        <div className="thumb"></div>
                    </button>
                </div>

                <a
                    href="https://drive.google.com/file/d/1wu1B5orfid_TDc-uvuURZer4EDqXY6lS/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <button className="resume-btn">View Resume</button>
                </a>
            </div>
        </nav>
    );
}
