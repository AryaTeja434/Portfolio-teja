import React from 'react'

function About() {
  return (
    <section id="about" className='mt-5 py-15 grid lg:grid-cols-2'>
        <div className='m-2 py-2 px-5 rounded-2xl bg-gray-900'>
            <h1 className='font-bold text-xl text-[#20b2a6]'>About me</h1>
            <div>
                <p className='py-2'>
                I'm an aspiring software developer with a strong interest in building
                modern web applications and solving real-world problems through code.
                My journey started with learning Python, and over time I have expanded
                my skills into frontend development using HTML, CSS, and JavaScript.
                </p>

                <p className='py-2'>
                I have hands-on experience building projects like a weather app,
                currency converter, and I'm currently working on my personal portfolio.
                I'm also exploring React to create more dynamic and scalable
                applications.
                </p>

                <p className='py-2'>
                I enjoy learning new technologies, improving my problem-solving skills,
                and preparing for technical interviews by practicing Data Structures
                and Algorithms. My goal is to continuously grow as a developer and
                contribute to impactful software solutions.
                </p>
            </div>
        </div>
        <div className='m-2 py-2 px-5 rounded-2xl bg-gray-900'>
          <h1 className='font-bold text-xl text-[#20b2a6] mb-2'>Skills</h1>
          <div className='space-y-2'>
            <div className="flex">
              <h1 className='whitespace-pre text-neutral-300'>Programming Languages: </h1>
              <p>Python,Javascript</p>
            </div>
            <div className="flex">
              <h1 className='whitespace-pre text-neutral-300'>Web Technologies: </h1>
              <p> HTML, CSS , Tailwind, React.js</p>
            </div>
            <div className="flex">
              <h1 className='whitespace-pre text-neutral-300'>Version Control: </h1>
              <p> Git, GitHub</p>
            </div>
            <div className="flex">
              <h1 className='whitespace-pre text-neutral-300'>Database: </h1>
              <p> MySQl</p>
            </div>
          </div>
        </div>
    </section>
  )
}

export default About
