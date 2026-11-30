// Keep the two narrated demonstrations from speaking over each other.
const demonstrations = document.querySelectorAll("video");
for (const player of demonstrations) {
  player.addEventListener("play", () => {
    for (const other of demonstrations) {
      if (other !== player && !other.paused) other.pause();
    }
  });
}
