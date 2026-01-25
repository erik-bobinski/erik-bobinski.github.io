import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import "./Sidebar.css";

export default function Sidebar() {
  // Rotating text animation
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(75);
  const [showCursor, setShowCursor] = useState(true);
  const words = ["Software Engineer", "Videogame Modder"];
  const deletingSpeed = 50;
  const pauseTime = 1000;

  // Blinking cursor
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Animated typing
  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? deletingSpeed : 75);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <img
          className="profile-image"
          src="/images/erik.jpg"
          alt="Erik Bobinski"
        />
        <h1 className="profile-name">Erik Bobinski</h1>
        <div className="rotating-text">
          <span className="typed-text">{text}</span>
          <span className={`cursor ${showCursor ? "visible" : ""}`}>|</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/posts">Posts</Link>
      </nav>

      <div className="sidebar-social">
        <a
          href="https://github.com/erik-bobinski"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/erik-bobinski"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://x.com/erikbobinski"
          target="_blank"
          rel="noopener noreferrer"
        >
          X
        </a>
        <a
          href="https://drive.google.com/file/d/1wu1B5orfid_TDc-uvuURZer4EDqXY6lS/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
        </a>
      </div>
    </aside>
  );
}
