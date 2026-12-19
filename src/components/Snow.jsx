"use client";
import { useEffect, useState } from "react";

export default function Snow() {
  const [flakes, setFlakes] = useState([]);

  useEffect(() => {
    setFlakes(
      Array.from({ length: 110 }, (_, i) => {
        const far = Math.random() < 0.5; // far flakes are small and blurry
        return {
          id: i,
          left: Math.random() * 100,
          size: far ? 3 + Math.random() * 4 : 8 + Math.random() * 12,
          duration: far ? 12 + Math.random() * 8 : 7 + Math.random() * 6,
          delay: -Math.random() * 15, // negative delay: snow is already falling on load
          drift: (Math.random() - 0.5) * 120,
          opacity: far ? 0.5 : 0.9,
          blur: far ? 1 : 0,
          glyph: !far && Math.random() < 0.5,
        };
      })
    );
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      <style>{`
        @keyframes snowfall {
          0%   { transform: translate3d(0,-10vh,0) rotate(0deg); }
          100% { transform: translate3d(var(--drift),110vh,0) rotate(360deg); }
        }
      `}</style>
      {flakes.map((f) =>
        f.glyph ? (
          <span
            key={f.id}
            className="absolute top-0 text-white"
            style={{
              left: `${f.left}%`,
              fontSize: f.size,
              opacity: f.opacity,
              "--drift": `${f.drift}px`,
              animation: `snowfall ${f.duration}s linear ${f.delay}s infinite`,
            }}
          >
            ❄
          </span>
        ) : (
          <span
            key={f.id}
            className="absolute top-0 rounded-full bg-white"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              filter: f.blur ? "blur(1px)" : "none",
              "--drift": `${f.drift}px`,
              animation: `snowfall ${f.duration}s linear ${f.delay}s infinite`,
            }}
          />
        )
      )}
    </div>
  );
}