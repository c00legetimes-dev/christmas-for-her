import { Howl } from "howler";
import { getImageUrl } from "@/lib/supabase";

let sound;
let currentFile;

export function startMusic(file = "music.mp3") {
  // if a different track is requested, stop the old one first
  if (sound && currentFile !== file) {
    sound.stop();
    sound.unload();
    sound = null;
  }

  if (!sound) {
    currentFile = file;
    const url = getImageUrl(file);
    sound = new Howl({
      src: [url],
      format: [file.split(".").pop().toLowerCase()],
      loop: true,
      volume: 0.4,
      html5: true,
      onloaderror: (id, err) => console.error("Music load error:", file, err),
      onplayerror: () => {
        sound.once("unlock", () => sound.play());
      },
    });
  }

  if (!sound.playing()) sound.play();
}

export function setMuted(muted) {
  if (sound) sound.mute(muted);
}