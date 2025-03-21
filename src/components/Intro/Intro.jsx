import React, { useState, useEffect } from "react";
import "./Intro.css";
import Navbar from "../Navbar/Navbar";
import { useTheme } from "../../App";

export default function Intro() {
    // for app-wide theme
    const { isDarkMode } = useTheme();

    // parameters for animated text
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(75);
    const [showCursor, setShowCursor] = useState(true);
    const words = ["Software Engineer", "Videogame Modder"];
    const deletingSpeed = 50;
    const pauseTime = 1000;

    // blinking cursor
    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor((prev) => !prev);
        }, 500);

        return () => clearInterval(cursorInterval);
    }, []);

    // animated typing
    useEffect(() => {
        const handleTyping = () => {
            // cycle thru the words
            const i = loopNum % words.length;
            const fullText = words[i];

            // expand or contract the word
            setText(
                isDeleting
                    ? fullText.substring(0, text.length - 1)
                    : fullText.substring(0, text.length + 1)
            );

            // set appropriate delay when writing or deleting
            setTypingSpeed(isDeleting ? deletingSpeed : 75);

            // finished writing word -> swap to delete
            if (!isDeleting && text == fullText) {
                setTimeout(() => setIsDeleting(true), pauseTime);
            }
            // finished deleting word -> swap to write
            else if (isDeleting && text === "") {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        // write/delete a char every typingSpeed ms
        const timer = setTimeout(handleTyping, typingSpeed);

        /* effect cleanup: clear timer before each new render
        to avoid memory leaks */
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum]);

    return (
        <div className={`intro-container ${isDarkMode ? "" : "light-mode"}`}>
            <div className="background dark-bg"></div>
            <div className="background light-bg"></div>
            <Navbar />

            <div className="intro-content">
                <div className={`intro-text ${isDarkMode ? "" : "light"}`}>
                    <b>Hey, It's Erik Bobinski, I'm a</b>
                    <span className="animated-text">
                        {text}
                        {showCursor ? "|" : ""}
                    </span>
                </div>

                <img className="erik-img" src="src/assets/images/erik.jpg" />
            </div>

            <div className="social-links">
                <a
                    href="https://github.com/erik-bobinski"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img
                        src={`src/assets/icons/${
                            isDarkMode ? "githubWhite.png" : "github.svg"
                        }`}
                        alt="GitHub"
                    />
                </a>
                <a
                    href="https://linkedin.com/in/erik-bobinski"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img src="src/assets/icons/linkedin.svg" alt="LinkedIn" />
                </a>
                <a
                    href="https://x.com/erikbobinski"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img
                        src={`src/assets/icons/${
                            isDarkMode ? "xWhite.png" : "x.svg"
                        }`}
                        alt="Twitter/X"
                    />
                </a>
            </div>
        </div>
    );
}
