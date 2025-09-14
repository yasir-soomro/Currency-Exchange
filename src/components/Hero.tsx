

"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function HomePage() {
  const projects = [
    {
      title: "Timer App",
      description: "A simple and elegant timer with start, pause, and reset options.",
      image: "/timer.jpeg",
      link: "/timer",
    },
    {
      title: "Stopwatch",
      description: "Track time precisely with lap functionality and smooth UI.",
      image: "/watch.jpeg",
      link: "/watch",
    },
    {
      title: "About Me",
      description: "Explore my other projects showcasing frontend & full stack work.",
      image: "/afzalsoomro.jpg",
      link: "/about",
    },
  ]

  return (
    <div className="min-h-screen my-20 bg-gray-50">
      {/* Hero Section */}
      <section className="text-center py-16 text-black">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Welcome to My Projects 
        </motion.h1>
        <p className="text-lg font-serif font-extralight md:text-xl max-w-2xl mx-auto">
          Showcasing my work in frontend development with Next.js, TypeScript & TailwindCSS.
        </p>
      </section>

      {/* Projects Section */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                width={600}
                height={400}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-2xl font-semibold mb-2">{project.title}</h2>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <a
                  href={project.link}
                  className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  View About
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  )
}
