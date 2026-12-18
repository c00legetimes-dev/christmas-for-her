import { Howl } from "howler";
import { getImageUrl } from "@/lib/supabase";

let sound;

export function startMusic() {
  if (!sound) {
    const url = getImageUrl("music.mp3");
    console.log("Music URL:", url);
    sound = new Howl({
      src: [url],
      format: ["mp3"],
      loop: true,
      volume: 0.4,
      html5: true,
      onloaderror: (id, err) => console.error("Music load error:", err),
      onplayerror: (id, err) => {
        console.error("Music play error:", err);
        sound.once("unlock", () => sound.play());
      },
    });
  }
  if (!sound.playing()) sound.play();
}

export function setMuted(muted) {
  if (sound) sound.mute(muted);
}