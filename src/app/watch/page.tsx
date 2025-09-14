

"use client"
import React, { useEffect, useState } from "react";

const Watch = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hourAngle = (hours + minutes / 60) * 30;
  const minuteAngle = (minutes + seconds / 60) * 6;
  const secondAngle = seconds * 6;

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-4 bg-gray-100">
      {/* Watch Face */}
      <div className="relative w-[90vw] max-w-[400px] aspect-square bg-white rounded-full shadow-2xl border-4 border-white flex items-center justify-center">
        {/* Numbers */}
        {[...Array(12)].map((_, i) => {
          const angle = (i + 1) * 30;
          const radius = 40; // distance from center in percentage
          const x = radius * Math.sin((angle * Math.PI) / 180);
          const y = -radius * Math.cos((angle * Math.PI) / 180);
          return (
            <div
              key={i}
              className="absolute text-black font-bold"
              style={{
                fontSize: "clamp(1rem, 4vw, 1.5rem)",
                left: `calc(50% + ${x}%)`,
                top: `calc(50% + ${y}%)`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {i + 1}
            </div>
          );
        })}

        {/* Hands */}
        {/* Hour hand */}
        <div
          className="absolute bg-black rounded-full"
          style={{
            width: "4%",
            height: "25%",
            top: "25%",
            left: "48%",
            transformOrigin: "bottom",
            transform: `rotate(${hourAngle}deg)`,
          }}
        />
        {/* Minute hand */}
        <div
          className="absolute bg-blue-400 rounded-full"
          style={{
            width: "3%",
            height: "35%",
            top: "15%",
            left: "48.5%",
            transformOrigin: "bottom",
            transform: `rotate(${minuteAngle}deg)`,
          }}
        />
        {/* Second hand */}
        <div
          className="absolute bg-red-500 rounded-full"
          style={{
            width: "2%",
            height: "40%",
            top: "10%",
            left: "49%",
            transformOrigin: "bottom",
            transform: `rotate(${secondAngle}deg)`,
          }}
        />

        {/* Center Circle */}
        <div className="absolute w-6 h-6 bg-black rounded-full"></div>
      </div>
    </div>
  );
};

export default Watch;
