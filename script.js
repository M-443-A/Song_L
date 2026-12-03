const audio = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
const progress = document.getElementById("progress");
const progressTrack = document.getElementById("progressTrack");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const playingText = document.getElementById("playingText");
const stage = document.getElementById("letterStage");
const openBtn = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "00:00";
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(
    Math.floor(seconds % 60)
  ).padStart(2, "0")}`;
}

openBtn.addEventListener("click", () => {
  stage.classList.add("open");
  letterContent.setAttribute("aria-hidden", "false");
  window.setTimeout(
    () => letterContent.scrollIntoView({ behavior: "smooth", block: "start" }),
    450
  );
});

playBtn.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      document.body.classList.add("music-playing");
      playIcon.textContent = "Ⅱ";
      playBtn.setAttribute("aria-label", "توقف آهنگ");
      playingText.textContent = "در حال پخش آهنگ…";
    } catch (error) {
      playingText.textContent = "پخش نشد؛ دوباره تلاش کن.";
    }
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", () => {
  document.body.classList.add("music-playing");
  playIcon.textContent = "Ⅱ";
  playBtn.setAttribute("aria-label", "توقف آهنگ");
  playingText.textContent = "در حال پخش آهنگ…";
});
audio.addEventListener("pause", () => {
  document.body.classList.remove("music-playing");
  playIcon.textContent = "▶";
  playBtn.setAttribute("aria-label", "پخش آهنگ");
  if (!audio.ended) playingText.textContent = "آهنگ متوقف شد";
});
audio.addEventListener(
  "loadedmetadata",
  () => (durationEl.textContent = formatTime(audio.duration))
);
audio.addEventListener("timeupdate", () => {
  const percent = audio.duration
    ? (audio.currentTime / audio.duration) * 100
    : 0;
  progress.style.width = `${percent}%`;
  currentTimeEl.textContent = formatTime(audio.currentTime);
  progressTrack.setAttribute("aria-valuenow", String(Math.round(percent)));
});
function seekFromPointer(event) {
  if (!Number.isFinite(audio.duration) || !audio.duration) return;
  const rect = progressTrack.getBoundingClientRect();
  const ratio = Math.min(
    1,
    Math.max(0, (event.clientX - rect.left) / rect.width)
  );
  audio.currentTime = ratio * audio.duration;
}
progressTrack.addEventListener("click", seekFromPointer);
progressTrack.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    if (Number.isFinite(audio.duration))
      audio.currentTime = Math.max(
        0,
        Math.min(
          audio.duration,
          audio.currentTime + (event.key === "ArrowRight" ? 5 : -5)
        )
      );
  }
});
audio.addEventListener("ended", () => {
  document.body.classList.remove("music-playing");
  playIcon.textContent = "▶";
  playBtn.setAttribute("aria-label", "پخش دوباره آهنگ");
  progress.style.width = "0%";
  currentTimeEl.textContent = "00:00";
  playingText.textContent = "برای شنیدن دوباره، پخش را بزن";
});
