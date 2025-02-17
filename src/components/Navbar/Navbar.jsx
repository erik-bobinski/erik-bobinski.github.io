import React from 'react';
import './Navbar.css';
import { useState } from 'react';

export default function Navbar({ toggleBackground }) {
    const [toggled, setToggled] = useState(false);

    const handleClick = () => {
        // toggle the slider button
        setToggled(!toggled);

        // toggle the background
        toggleBackground();
    }

    return (
        <nav className="navbar-wrapper">
            <div className="navbar">
                <a className="logo" href="#">&lt;Erik Bobinski /&gt;</a>

                <ul className="nav-links">
                    <li><a>About</a></li>
                    <li><a>Skills</a></li>
                    <li><a>Projects</a></li>
                </ul>

                <div className="theme-btn-wrapper">
                    <img className="theme-icon" src={`${toggled ? "src/assets/icon-light.png" : "src/assets/icon-dark.png"}`}></img>
                    <button className={`theme-btn ${toggled ? 'toggled' : ''}`} onClick={handleClick}>
                        <div className="thumb"></div>
                    </button>
                </div>

                <button className="resume-btn">View Resume</button>

            </div>
        </nav>
    );
}