"use client";
import { useState } from "react";
import Scenery from "@/components/Scenery";
import Snow from "@/components/Snow";
import GiftIntro from "@/components/GiftIntro";
import StorySlides from "@/components/StorySlides";
import ScratchCards from "@/components/ScratchCards";
import TypedLetter from "@/components/TypedLetter";
import Finale from "@/components/Finale";
import { setMuted } from "@/lib/music";

export default function Home() {
  const [stage, setStage] = useState("intro");
  const [muted, setMutedState] = useState(false);

  const toggleMute = () => {
    setMuted(!muted);
    setMutedState(!muted);
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(to bottom, #12082a 0%, #3b0d1f 55%, #7a1426 100%)",
      }}
    >
      <Scenery />
      <Snow />

      {stage !== "intro" && (
        <button
          onClick={toggleMute}
          className="fixed right-3 top-8 z-50 rounded-full bg-black/40 px-3 py-1 text-sm"
        >
          {muted ? "🔇" : "🔊"}
        </button>
      )}

      {stage === "intro" && <GiftIntro onOpen={() => setStage("story")} />}
      {stage === "story" && <StorySlides onFinish={() => setStage("scratch")} />}
      {stage === "scratch" && <ScratchCards onNext={() => setStage("letter")} />}
      {stage === "letter" && <TypedLetter onNext={() => setStage("finale")} />}
      {stage === "finale" && <Finale onReplay={() => setStage("intro")} />}
    </main>
  );
}