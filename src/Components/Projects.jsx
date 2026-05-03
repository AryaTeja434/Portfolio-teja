import React from 'react'
import hero from "../assets/hero.png"
import { FaGithub,FaLocationArrow  } from "react-icons/fa"
import { ArrowUpRight } from "lucide-react";
const projects = [
  {
    title: "Weather App",
    description:
      "A responsive weather application that fetches real-time data using a REST API. Implements dynamic UI updates, search functionality, and error handling for invalid inputs.",
    image: "WeatherApp.png",
    tags: ["HTML", "CSS", "JavaScript", "API"],
    link: "https://weather-app-api-coral.vercel.app/",
    github: "https://github.com/AryaTeja434/weatherApp-API-",
  },
  {
    title: "Word Guess Game (Assembly: Endgame)",
    description:
      "A React-based word guessing game featuring state-driven UI, conditional rendering, and interactive gameplay logic. Designed to handle user input, track attempts, and dynamically update game status.",
    image: "GuessGame.png",
    tags: ["React", "JavaScript", "CSS"],
    link: "https://word-guess-game-ivory.vercel.app/",
    github: "https://github.com/AryaTeja434/wordGuessGame",
  },
  {
    title: "Gemini AI Assistant",
    description:
      "An AI-powered application leveraging Google's Gemini Pro for streaming text generation and image analysis.",
    image: "GeminiAPI.png",
    tags: ["React", "Google Gemini API", "Tailwind"],
    link: "https://gemini-api-psi-orpin.vercel.app/",
    github: "https://github.com/AryaTeja434/GeminiAPI",
  },
];
function Projects() {
  return (
    <section id="projects">
        <div className='bg-gray-900 p-2 m-3'>
          <h1 className='text-center text-xl font-bold text-[#20b2a6] '>Projects</h1>
          <div className='flex justify-center flex-wrap'>
            {projects.map(project=>(
              <div className='bg-gray-800 m-4 p-2 rounded-xl text-center w-86 space-y-2'>
                <a href={project.link}><img src={project.image} className='h-52 w-full  object-cover' alt="Hello" /></a>
                <h1 className='font-semibold'>{project.title}</h1>
                {/* <h1 className=''>{project.description}</h1> */}
                <div className='flex justify-center gap-2'>
                  {project.tags.map(tag=>(
                    <span className='rounded-full px-3 py-1 text-xs bg-gray-600'>{tag}</span>
                  ))}
                </div>
                <div className='flex justify-between text-neutral-400'>
                  <a className='flex items-center text-sm bg-gray-900 p-1' href={project.link}>
                    <h2>Live Demo</h2>
                    <ArrowUpRight/>
                  </a>
                  <a className='flex items-center gap-2 text-sm bg-gray-900 p-1' href={project.github}>
                    <h2>GitHub</h2>
                    <FaGithub/>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
  )
}

export default Projects
