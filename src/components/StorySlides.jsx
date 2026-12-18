"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { slides } from "@/data/story";
import { getImageUrl } from "@/lib/supabase";

function PrankSlide({ fake, real }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="px-6 text-center">
      <motion.p
        key={revealed ? "real" : "fake"}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl font-semibold"
      >
        {revealed ? real : fake}
      </motion.p>
      {!revealed && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setRevealed(true);
          }}
          className="mt-6 rounded-full bg-white/20 px-6 py-2 active:scale-95"
        >
          Tap to verify 👀
        </button>
      )}
    </div>
  );
}

function ChatSlide({ messages }) {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 px-6">
      {messages.map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.8 }}
          className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
            m.from === "me"
              ? "self-end rounded-br-sm bg-green-600"
              : "self-start rounded-bl-sm bg-white/20"
          }`}
        >
          {m.text}
        </motion.div>
      ))}
    </div>
  );
}

function PhotoSlide({ image, caption }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex flex-col items-center px-6">
      <div className="rotate-[-2deg] bg-white p-3 pb-10 shadow-2xl">
        {failed ? (
          <div className="flex h-72 w-64 items-center justify-center bg-gray-200 px-4 text-center text-xs text-gray-500">
            Image not found: {image}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={getImageUrl(image)}
            alt={caption}
            className="h-72 w-64 object-cover"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <p className="mt-6 text-center text-lg">{caption}</p>
    </div>
  );
}

function ScreenshotSlide({ image, caption }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex flex-col items-center px-6">
      <div className="rounded-3xl border-4 border-white/30 bg-black p-1 shadow-2xl">
        {failed ? (
          <div className="flex h-64 w-48 items-center justify-center px-4 text-center text-xs text-white/60">
            Image not found: {image}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={getImageUrl(image)}
            alt={caption}
            className="max-h-[60vh] w-auto max-w-[75vw] rounded-2xl object-contain"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <p className="mt-5 text-center text-base">{caption}</p>
    </div>
  );
}

export default function StorySlides({ onFinish }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const next = () =>
    index < slides.length - 1 ? setIndex(index + 1) : onFinish();
  const prev = () => index > 0 && setIndex(index - 1);

  // One tap handler: left third = back, rest = next
  const handleTap = (e) => {
    const x = e.clientX / window.innerWidth;
    if (x < 0.33) prev();
    else next();
  };

  return (
    <div
      onClick={handleTap}
      className="relative z-10 flex min-h-screen cursor-pointer select-none flex-col"
    >
      <div className="flex gap-1 px-3 pt-4">
        {slides.map((_, i) => (
          <div key={i} className="h-1 flex-1 rounded bg-white/30">
            <div
              className="h-full rounded bg-white transition-all"
              style={{ width: i <= index ? "100%" : "0%" }}
            />
          </div>
        ))}
      </div>

      <motion.div
        key={index}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-1 flex-col items-center justify-center"
      >
        {slide.type === "text" && (
          <div className="px-8 text-center">
            <p className="mb-2 text-sm uppercase tracking-widest text-yellow-300">
              {slide.chapter}
            </p>
            <h2 className="text-4xl font-bold">{slide.title}</h2>
            <p className="mt-4 text-white/80">{slide.text}</p>
          </div>
        )}
        {slide.type === "photo" && <PhotoSlide {...slide} />}
        {slide.type === "screenshot" && <ScreenshotSlide {...slide} />}
        {slide.type === "prank" && <PrankSlide {...slide} />}
        {slide.type === "chat" && <ChatSlide messages={slide.messages} />}
      </motion.div>
    </div>
  );
}