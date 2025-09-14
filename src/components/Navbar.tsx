

"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

interface Imenu {
  title: string
  link: string
}

export const Menu: Imenu[] = [
  { title: "Home", link: "/" },
  { title: "About", link: "/about" },
  { title: "Timer", link: "/timer" },
  { title: "Watch", link: "/watch" },
]

const Navbar = () => {
  const path_name = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="w-full bg-slate-900 text-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-20 px-4 md:px-8">
        {/* Logo */}
        <div className="text-2xl font-bold text-white">MyLogo</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 font-medium">
          {Menu.map((item) => (
            <li key={item.link}>
              <Link
                href={item.link}
                className={
                  path_name === item.link
                    ? "text-green-500 font-bold"
                    : "hover:text-green-400"
                }
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-slate-900 px-4 pb-4 space-y-3 text-center">
          {Menu.map((item) => (
            <li key={item.link}>
              <Link
                href={item.link}
                className={
                  path_name === item.link
                    ? "text-green-500 font-bold block"
                    : "text-white hover:text-green-400 block"
                }
                onClick={() => setIsOpen(false)}
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Navbar
