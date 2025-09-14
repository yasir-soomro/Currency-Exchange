

"use client"
import Image from "next/image"
import React from "react"

const About = () => {
  const skills = [
    { name: "Next.js", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "Tailwind CSS", level: 95 },
    { name: "React", level: 90 },
    { name: "Python", level: 75 },
  ]

  return (
    <div className="w-full min-h-screen bg-white  mt-20 flex flex-col items-center font-serif px-4 py-16">
      {/* Page Title */}
      <h1 className="text-4xl md:text-5xl font-bold  mb-8 font-serif text-center">
        About Me
      </h1>

      {/* About Description */}
      <p className="max-w-3xl  text-black text-lg md:text-xl mb-12 leading-relaxed text-justify font-extralight font-serif">
        Hello! I&apos;m Muhammad Afzal, a passionate Frontend Developer skilled in
        Next.js, TypeScript, Tailwind CSS, and Python. I love building modern,
        responsive web applications and exploring cutting-edge technologies like
        OpenAI Agents SDK. My goal is to create clean and efficient solutions
        that bring value to users and businesses alike.
      </p>

      {/* Profile Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 max-w-5xl w-full bg-white shadow-lg rounded-xl p-6 md:p-12">
        {/* Profile Image */}
        <div className="w-full max-w-xs md:max-w-sm relative flex-shrink-0 shadow-lg transform hover:scale-105 transition-transform duration-300">
          <Image
            src="/afzalsoomro.jpg" // replace with your image
            alt="Profile"
            width={400}
            height={400}
            className="object-contain w-full h-auto rounded-full"
          />
        </div>

        {/* Info */}
        <div className="flex-1 space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
            Muhammad Afzal
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
            I specialize in frontend development using modern technologies like
            Next.js, TypeScript, Tailwind CSS, and React. I also explore AI and
            Python projects in my free time. I enjoy learning new frameworks,
            building projects, and solving challenging problems in web
            development.
          </p>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
            I&apos;m always excited to collaborate on innovative projects and
            contribute to meaningful solutions. My mission is to deliver clean,
            scalable, and high-performance web applications.
          </p>

          {/* Skills Section */}
          <div className="mt-4">
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
              Skills
            </h3>
            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700 font-medium">{skill.name}</span>
                    <span className="text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-green-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
