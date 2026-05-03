import React from 'react'
import { FaLinkedin, FaGithub,FaTwitter, FaDownload, FaArrowRight, 
FaChevronDown } from 'react-icons/fa'

const socialLinks= [
                { icon: FaGithub, href: "https://github.com/AryaTeja434" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/teja-d-s-a20919265/" },
                
              ]

const skills = [
  "React",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Vercel",
  "Tailwind CSS",
  "Python",
  "Git",
  "GitHub Actions",
];

function Hero() {
  return (
    <section className='relative min-h-screen mx-auto'>\
        <div className='flex items-center justify-center'>
            <div className="absolute inset-0">
                <img src="https://i.pinimg.com/736x/fd/09/94/fd099408f7d2823899b828cda6a13dc9.jpg" className='w-full h-full object-cover opacity-40'/>
            </div>

            {/* {content} */}
            <div className='z-50 grid md:grid-cols-2 items-center px-6 pt-10'>
                <div className='px-4 space-y-5'>
                    <h1 className='text-sm bg-black text-[#20b2a6] animate-pulse inline-block rounded-full animate-fade-in animation-delay-200'>
                        Software Engineer
                    </h1>
                    <h1 className="z-50 text-4xl md:text-6xl font-bold leading-tight animate-fade-in animation-delay-100 animation-delay-400">
                        Building <span className='text-[#20b2a6]'>real-world</span>
                        <br />
                        projects with
                        <br />
                        <span className="font-serif italic font-normal text-white">
                            clean and efficient code.
                        </span>
                    </h1>
                    <p className='text-md md:text-2xl text-neutral-300 animate-fade-in animation-delay-600'>
                        Hi, I'm Soundarya Teja — a software engineer specializing in
                        React and python. I build scalable, performant web
                        applications that users love.
                    </p>
                    <div className="flex flex-wrap gap-2 ">
                        <a href="#contact"><button className='bg-[#20b2a6] rounded-2xl p-2'>Contact Me</button></a>
                        <a href="/resume.pdf" target='_blank'><button className='bg-black rounded-2xl p-2 flex items-center gap-1'> <FaDownload size={12}/> Download CV</button></a>
                    </div>

                    {/* {socialLinks} */}
                    <div className="flex gap-4 px-2">
                    {
                        socialLinks.map((link,ind)=>(
                            <a href={link.href}>{<link.icon/>}</a>

                        ))
                    }
                    </div>         
                </div>

                
                
                <div className="flex justify-center">
                    <img src="profile3.jfif" className=' h-56 md:h-86 rounded-2xl shadow-olive-400 shadow-md object-cover' alt="" />    
                </div>    
                
            </div>
        </div>

        {/* {Technologies} */}
        <div className='overflow-hidden mt-2'>
            <p className="text-sm  py-1 text-center">
             Technologies I work with
            </p>
            <div className="flex animate-marquee w-max ">
            {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className=" px-8 py-2 shrink-0">
                <span className="text-xl font-semibold text-neutral-400">
                    {skill}
                </span>
                </div>
            ))}
            </div>
        </div>

    </section>
  )
}

export default Hero
