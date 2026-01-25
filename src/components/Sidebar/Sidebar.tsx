import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";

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
    <aside className="flex flex-col gap-8 md:items-start md:text-left items-center text-center">
      <div className="flex flex-col md:items-start items-center">
        <img
          className="w-[150px] h-[150px] rounded-full object-cover mb-4 grayscale-[20%]"
          src="/images/erik.jpg"
          alt="Erik Bobinski"
        />
        <h1 className="text-xl font-bold mb-1">Erik Bobinski</h1>
        <div className="text-sm text-muted italic min-h-6">
          <span className="text-accent">{text}</span>
          <span className={`transition-opacity duration-100 ${showCursor ? "opacity-100" : "opacity-0"}`}>|</span>
        </div>
      </div>

      <nav className="flex md:flex-col md:gap-2 flex-row gap-6 justify-center">
        <Link to="/" className="text-base font-normal py-1 text-text hover:text-accent">Home</Link>
        <Link to="/projects" className="text-base font-normal py-1 text-text hover:text-accent">Projects</Link>
        <Link to="/posts" className="text-base font-normal py-1 text-text hover:text-accent">Posts</Link>
      </nav>

      <div className="flex md:flex-col md:mt-auto flex-row flex-wrap gap-2 justify-center mt-4">
        <a
          href="https://github.com/erik-bobinski"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black px-3 py-1 text-sm font-bold transition-all duration-200 w-fit hover:bg-accent hover:text-black"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/erik-bobinski"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black px-3 py-1 text-sm font-bold transition-all duration-200 w-fit hover:bg-accent hover:text-black"
        >
          LinkedIn
        </a>
        <a
          href="https://x.com/erikbobinski"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black px-3 py-1 text-sm font-bold transition-all duration-200 w-fit hover:bg-accent hover:text-black"
        >
          X
        </a>
        <a
          href="https://drive.google.com/file/d/1wu1B5orfid_TDc-uvuURZer4EDqXY6lS/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black px-3 py-1 text-sm font-bold transition-all duration-200 w-fit hover:bg-accent hover:text-black"
        >
          Resume
        </a>
      </div>
    </aside>
  );
}
