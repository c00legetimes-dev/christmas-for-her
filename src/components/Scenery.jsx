"use client";
import { useEffect, useState } from "react";

const BULB_COLORS = ["#ff4d4d", "#ffd84d", "#4dff88", "#4dc3ff", "#ff7ae0"];

// Bottom row: emoji, size, animation, delay
const CHARACTERS = [
  { e: "🎄", size: 44, anim: "sway", delay: 0 },
  { e: "⛄", size: 52, anim: "bob", delay: 0.3 },
  { e: "🎁", size: 30, anim: "bob", delay: 0.9 },
  { e: "🎅", size: 56, anim: "wave", delay: 0.2 },
  { e: "🧝", size: 46, anim: "bob", delay: 0.6 },
  { e: "🦌", size: 50, anim: "sway", delay: 0.4 },
  { e: "🎄", size: 38, anim: "sway", delay: 1 },
];

export default function Scenery() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 35 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 55,
        size: 2 + Math.random() * 3,
        delay: Math.random() * 4,
      }))
    );
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <style>{`
        @keyframes twinkle { 0%,100% { opacity:.2; transform:scale(.8);} 50% { opacity:1; transform:scale(1.3);} }
        @keyframes blinkbulb { 0%,100% { opacity:1; } 50% { opacity:.25; } }
        @keyframes bob { 0%,100% { transform:translateY(0);} 50% { transform:translateY(-8px);} }
        @keyframes sway { 0%,100% { transform:rotate(-5deg);} 50% { transform:rotate(5deg);} }
        @keyframes wave { 0%,100% { transform:rotate(-8deg) translateY(0);} 50% { transform:rotate(8deg) translateY(-6px);} }
        @keyframes fly {
          0%   { transform: translateX(-40vw); }
          100% { transform: translateX(140vw); }
        }
        @keyframes glow { 0%,100% { filter: drop-shadow(0 0 8px #fff7c2);} 50% { filter: drop-shadow(0 0 18px #fff7c2);} }
      `}</style>

      {/* Stars */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-yellow-100"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animation: `twinkle 3s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}

      {/* Moon */}
      <div
        className="absolute left-5 top-14 text-5xl"
        style={{ animation: "glow 4s ease-in-out infinite" }}
      >
        🌙
      </div>

      {/* Christmas lights */}
      <div className="absolute inset-x-0 top-0 flex justify-around">
        {Array.from({ length: 16 }, (_, i) => (
          <span
            key={i}
            className="block h-2.5 w-2.5 rounded-full"
            style={{
              background: BULB_COLORS[i % BULB_COLORS.length],
              boxShadow: `0 0 10px 3px ${BULB_COLORS[i % BULB_COLORS.length]}`,
              marginTop: i % 2 === 0 ? 2 : 8,
              animation: `blinkbulb 1.6s ease-in-out ${i * 0.15}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Santa's sleigh flying across the sky */}
      <div
        className="absolute top-[14%] whitespace-nowrap text-4xl"
        style={{ animation: "fly 16s linear 3s infinite" }}
      >
        🎅🛷🦌🦌
      </div>

      {/* Snowy hills */}
      <svg
        className="absolute bottom-0 w-full"
        style={{ height: "18vh" }}
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,45 C60,10 140,10 200,40 C260,70 340,20 400,35 L400,100 L0,100 Z"
          fill="#c9d8ee"
          opacity="0.9"
        />
        <path
          d="M0,65 C80,35 160,45 230,60 C300,75 360,45 400,55 L400,100 L0,100 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Cute characters standing on the snow */}
      <div className="absolute inset-x-0 bottom-[1.5vh] flex items-end justify-around px-2">
        {CHARACTERS.map((c, i) => (
          <span
            key={i}
            style={{
              fontSize: c.size,
              lineHeight: 1,
              display: "inline-block",
              transformOrigin: "bottom center",
              animation: `${c.anim} ${2 + (i % 3) * 0.5}s ease-in-out ${c.delay}s infinite`,
            }}
          >
            {c.e}
          </span>
        ))}
      </div>
    </div>
  );
}