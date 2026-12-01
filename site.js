// Playing a recording or demo pauses the other videos on the page.
const players = document.querySelectorAll("video");
for (const player of players) {
  player.addEventListener("play", () => {
    for (const other of players) {
      if (other !== player && !other.paused) other.pause();
    }
  });
}
