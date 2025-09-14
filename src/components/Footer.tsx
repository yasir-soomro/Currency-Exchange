// components/Footer.tsx
"use client"

import Link from "next/link"
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {/* Left Section */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Muhammad Afzal
          </h2>
          <p className="text-sm">
            Frontend Developer | Next.js • TypeScript • TailwindCSS
          </p>
        </div>

        {/* Center Section */}
        <div className="flex flex-col space-y-2 text-sm">
          <a href="/" className="hover:text-white transition">
            Home
          </a>
          <Link href="/about" className="hover:text-white transition">
            About Me
          </Link>
          <Link href="/timer" className="hover:text-white transition">
            Timer
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex space-x-4 text-lg">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            className="hover:text-white transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            className="hover:text-white transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            className="hover:text-white transition"
          >
            <FaTwitter />
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-xs text-gray-500 mt-6 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Muhammad Afzal. All rights reserved.
      </div>
    </footer>
  )
}
