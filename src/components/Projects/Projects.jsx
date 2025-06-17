import { useState } from "react";
import "./Projects.css";
import { useTheme } from "../../App";
import ProjectsList from "./ProjectsList/ProjectsList";
import ProjectView from "./ProjectView/ProjectView";

export const projects = [
    {
        id: 1,
        title: "Leetcodle",
        description: `Full-stack web application that serves a coding problem daily in the style 
        Worlde. It utilizes Next.js and React for server-side rendering and server actions to 
        optimize the flow of data. It implements a performant and customizable code editor via 
        CodeMirror and safe Remote Code Execution via Judge0 API. The Clerk SDK implements 
        authentication and authorization for users to optionally sign in and store their sessions.
        Supabase/Postgres securely stores user data and crons a daily AI generated coding problem.`,
        icons: {
            github: "/icons/github.svg",
            githubWhite: "/icons/githubWhite.png",
            nextjs: "/icons/nextjs.svg",
            react: "/icons/react.svg",
            supabase: "/icons/supabase.svg",
            postgres: "/icons/postgres.svg",
            link: "/icons/link.svg",
            linkWhite: "/icons/linkWhite.png"

        },
        media: "/images/leetcodle.png",
        githubUrl: "https://github.com/erik-bobinski/leetcodle",
        link: "https://leetcodle.vercel.app"
    },
    {
        id: 2,
        title: "valRandomizer",
        description: `valRandomizer is a full-stack web project based on the video game Valorant. 
        Use the front-end, developed in Angular and inspired by the visual design of Valorant in-game, 
        to choose a character to play in-game that is randomly generated. You can then get a randomly 
        generated challenge made possible by the back-end written in TypeScript with Express, 
        which makes a call to the OpenAI API to generate the challenge associated with the respective character.`,
        icons: {
            github: "/icons/github.svg",
            githubWhite: "/icons/githubWhite.png",
            angular: "/icons/angular.svg",
            typescript: "/icons/typescript.svg"
        },
        media: "https://www.youtube.com/embed/TdFNGlYvRRo?si=dDreRYjeIJjmWF58",
        githubUrl: "https://github.com/erik-bobinski/valRandomizer"
    },
    {
        id: 3,
        title: "ultimate-reslotter",
        description: `
            A CLI video game modding tool written in Rust, to be used in conjunction with the custom firmware, 'Atmosphere', 
            for the Nintendo Switch console. The tool is designed to be performant in parsing system directories for video game 
            files, then altering them to achieve compatibility with custom firmware. See the provided GitHub repository for more 
            information on its purpose and implementation.
            `,
        icons: {
            github: "/icons/github.svg",
            githubWhite: "/icons/githubWhite.png",
            rust: "/icons/rust.svg"
        },
        media: "/images/ultimatereslotter.gif",
        githubUrl: "https://github.com/erik-bobinski/ultimate-reslotter"
    },
    {
        id: 4,
        title: "Gif Skeletonizer",
        description: `Image Skeletonization is the process of reducing binary objects in an image to 1-pixel width.
            This is useful for understanding the topology of images or analzying its features. I collaborated with
            a team to apply this concept to a gif. We achieved this by deconstructing an input gif and applying a 
            skeletonization algorithm to each frame, then reconstructing the gif. The Tkinter library was used to create 
            a UI and grant access to the user's file dialog to choose their input gif, then display the results.
            `,
        icons: {
            github: "/icons/github.svg",
            githubWhite: "/icons/githubWhite.png",
            python: "/icons/python.svg"
        },
        media: "/images/skelegif.gif",
        githubUrl: "https://github.com/hteele/Skele-gif"
    },
    {
        id: 5,
        title: "Lateral Leap Game",
        description: `
            Collaborated with a team to program a video game in VHDL(hardware description language), inspired by the 
            original Pong game from the 1970s. Control the horizontal movement of the ball as you bounce across moving platforms
            to survive as long as you can. Your score is tracked in seconds survived, which is displayed on the counter of your 
            FPGA! I contributed to the project by implementing a pseudo-random coordinate generator for the spawning platforms 
            as a concurrent process, as well as fine-tuning the speed of objects throughout the game.
            Click the GitHub icon above to see verbose documentation of this project in the repository's ReadMe.
            `,
        icons: {
            github: "/icons/github.svg",
            githubWhite: "/icons/githubWhite.png",
            vhdl: "/icons/vhdl.png"
        },
        media: "/images/lateralleap.gif",
        githubUrl: "https://github.com/erik-bobinski/CPE487_finalProject"
    },
    {
        id: 6,
        title: "Airport Queueing System",
        description: `
            Collaborated with a team to design and optimize the performance of an airport queue system, then presented our findings.
            The system was designed in OMNeT++, a C++ IDE designed for modeling and simulating systems. I contributed by 
            designing and implementing the check-in portion of the model, and leading the presentation of the model's output
            and validation with some statistical analysis.
            `,
        icons: {
            github: "/icons/github.svg",
            githubWhite: "/icons/githubWhite.png",
            C: "/icons/C.svg"
        },
        media: "/images/airportqueueingsystem.png",
        githubUrl:
            "https://github.com/Aoli03/CPE345-Modeling-And-Simulation-Project"
    }
];

export default function Projects() {
    const { isDarkMode } = useTheme();

    // one project can be open at a time
    const [open, setOpen] = useState("");

    return (
        <section className={`projects-container ${isDarkMode ? "" : "light"}`}>
            <h2 id="projects">What I've Done</h2>
            <section className="showcase-container">
                <ProjectsList className="projects-list" open={open} setOpen={setOpen} />
                <ProjectView className="project-view" open={open} />
            </section>
        </section>
    );
}
