"use client";
import { useEffect, useRef, useState } from "react";
import { NAME } from "@/data/story";

const FROM = "Rohan";

const LETTER = `Dear ${NAME},

Merry Christmas! 🎄

We started as two people who never talked in class. Then you pranked your way into my life, and I forgot who you were for five whole minutes. Best mistake ever.

Even after 2.5 years of silence, one text and it felt like no time had passed. That is how I know this friendship is the real thing.

Thank you for pushing me to become a better person. You never made it sound like a lecture. You just made me want to do better.

Now the serious part. This is your last attempt at NDA, and I know what it means to you. I have seen how hard you work, and I am not worried even a little, because you are going to crack it. On the bad days, call me. On the good days, call me. I will be there either way, with zero pranks. (Okay, maybe one tiny one after the result.)

Keep studying, keep believing, and keep roasting me.

Your best friend,
${FROM}`;

export default function TypedLetter({ onNext }) {
  const [count, setCount] = useState(0);
  const boxRef = useRef(null);
  const done = count >= LETTER.length;

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setCount((c) => c + 1), 35);
    return () => clearInterval(t);
  }, [done]);

  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [count]);

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 py-8">
      <div
        ref={boxRef}
        className="max-h-[70vh] w-full max-w-md overflow-y-auto rounded-2xl bg-[#fff8e7] p-6 text-[#4a2c1a] shadow-2xl"
      >
        <p className="whitespace-pre-wrap text-base leading-relaxed">
          {LETTER.slice(0, count)}
          {!done && <span className="animate-pulse">|</span>}
        </p>
      </div>
      <div className="mt-5 flex gap-3">
        {!done && (
          <button
            onClick={() => setCount(LETTER.length)}
            className="rounded-full bg-white/20 px-5 py-2 text-sm"
          >
            Skip typing
          </button>
        )}
        {done && (
          <button
            onClick={onNext}
            className="rounded-full bg-white px-8 py-3 font-semibold text-red-700 shadow-lg active:scale-95"
          >
            One last thing 🎁
          </button>
        )}
      </div>
    </div>
  );
}