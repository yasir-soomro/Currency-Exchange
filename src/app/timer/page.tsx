


"use client"
import React, { useState, useRef } from "react"
import { motion } from "framer-motion"

const Timer = () => {
  const [seconds, setSeconds] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Start Timer
  function startTimer() {
    if (intervalRef.current) return
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)
  }

  // Stop Timer
  function stopTimer() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  // Reset Timer
  function reset() {
    setSeconds(0)
    stopTimer()
  }

  // Convert seconds → hours:minutes:seconds
  const hour = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900">
      {/* Card */}
      <motion.div
        className="bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl flex flex-col items-center text-gray-900 w-full max-w-md sm:max-w-lg md:max-w-xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center">⏱ Timer</h1>

        {/* Time Display */}
        <motion.h2
          className="text-5xl sm:text-6xl md:text-7xl font-mono font-extrabold tracking-widest mb-10 text-blue-700"
          key={seconds}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {hour.toString().padStart(2, "0")}:
          {minutes.toString().padStart(2, "0")}:
          {secs.toString().padStart(2, "0")}
        </motion.h2>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center w-full">
          <button
            onClick={startTimer}
            className="flex-1 min-w-[100px] bg-green-600 hover:bg-green-700 active:scale-95 px-5 py-3 rounded-xl font-semibold shadow-md text-white transition"
          >
            Start
          </button>

          <button
            onClick={stopTimer}
            className="flex-1 min-w-[100px] bg-yellow-500 hover:bg-yellow-600 active:scale-95 px-5 py-3 rounded-xl font-semibold shadow-md text-white transition"
          >
            Stop
          </button>

          <button
            onClick={reset}
            className="flex-1 min-w-[100px] bg-red-600 hover:bg-red-700 active:scale-95 px-5 py-3 rounded-xl font-semibold shadow-md text-white transition"
          >
            Reset
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default Timer
