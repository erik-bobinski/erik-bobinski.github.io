export interface Project {
  id: number;
  title: string;
  description: string;
  icons: Record<string, string>;
  media: string;
  githubUrl: string;
  link?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Leetcodle",
    description: `Web app that serves a coding problem daily in spirit of Leetcode and Worlde. 
        Built on Next.js and the Vercel AI-SDK for LLMs to generate and grade daily problems. 
        Also uses my own janky mini code-parsing engine to format source code in many coding languages for AI workflows. 
        The project is indefinitely 90% complete so it's not production-ready, just a toy project for learning.`,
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
    link: "https://leetcodle.com"
  },
  {
    id: 2,
    title: "ultimate-reslotter",
    description: `A CLI video game modding tool written in Rust, to be used in conjunction with the custom firmware, 'Atmosphere', 
            for the Nintendo Switch console. The tool is designed to be performant in parsing system directories for video game 
            files, then altering them to achieve compatibility with custom firmware. See the Github repo for a deep dive.`,
    icons: {
      github: "/icons/github.svg",
      githubWhite: "/icons/githubWhite.png",
      rust: "/icons/rust.svg"
    },
    media: "/images/ultimatereslotter.gif",
    githubUrl: "https://github.com/erik-bobinski/ultimate-reslotter"
  },
  {
    id: 3,
    title: "Gif Skeletonizer",
    description: `Image Skeletonization is the process of reducing binary objects in an image to 1-pixel width.
            This is useful for understanding the topology of images or analzying its features. I worked with
            a team to apply this concept to a gif. We achieved this by deconstructing an input gif and applying a 
            skeletonization algorithm to each frame, then reconstructing the gif. Written in python.`,
    icons: {
      github: "/icons/github.svg",
      githubWhite: "/icons/githubWhite.png",
      python: "/icons/python.svg"
    },
    media: "/images/skelegif.gif",
    githubUrl: "https://github.com/hteele/Skele-gif"
  },
  {
    id: 4,
    title: "Lateral Leap Game",
    description: `Collaborated with a team to program a video game in VHDL, inspired by the 
            original Pong game from the 1970s. Control the horizontal movement of the ball as you bounce across moving platforms
            to survive as long as you can. Your score is tracked in seconds survived, which is displayed on the counter of your 
            FPGA. I implemented a pseudo-random coordinate generator for the spawning platforms as a concurrent process, 
            as well as fine-tuning the speed of objects throughout the game.`,
    icons: {
      github: "/icons/github.svg",
      githubWhite: "/icons/githubWhite.png",
      vhdl: "/icons/vhdl.png"
    },
    media: "/images/lateralleap.gif",
    githubUrl: "https://github.com/erik-bobinski/CPE487_finalProject"
  },
  {
    id: 5,
    title: "Airport Queueing System",
    description: `Designed and optimized the performance of an airport queueing system.
            The system was designed in OMNeT++, a C++ IDE designed for modeling and simulating systems.`,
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
