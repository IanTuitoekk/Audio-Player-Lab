const audio = document.getElementById("audio");
const fileInput = document.getElementById("fileInput");

const playPauseBtn = document.getElementById("playPauseBtn");
const muteBtn = document.getElementById("muteBtn");
const loopBtn = document.getElementById("loopBtn");

const volumeSlider = document.getElementById("volumeSlider");
const progressBar = document.getElementById("progressBar");

const backBtn = document.getElementById("backBtn");
const forwardBtn = document.getElementById("forwardBtn");

const timeDisplay = document.getElementById("time");

const playIcon = '<i class="fa-solid fa-play"></i>';
const pauseIcon = '<i class="fa-solid fa-pause"></i>';

// Load file
fileInput.onchange = () => {
  const file = fileInput.files[0];
  if (file) {
    audio.src = URL.createObjectURL(file);
  }
};

// Play / Pause Toggle
playPauseBtn.onclick = () => {
  if (audio.paused) {
    audio.play();
    playPauseBtn.innerHTML = pauseIcon;
  } else {
    audio.pause();
    playPauseBtn.innerHTML = playIcon;
  }
};

// Reset icon when finished
audio.onended = () => {
  playPauseBtn.innerHTML = playIcon;
};

// Mute
muteBtn.onclick = () => {
  audio.muted = !audio.muted;
  muteBtn.innerHTML = audio.muted
    ? '<i class="fa-solid fa-volume-xmark"></i>'
    : '<i class="fa-solid fa-volume-high"></i>';
};

// Loop
loopBtn.onclick = () => {
  audio.loop = !audio.loop;
  loopBtn.style.background = audio.loop ? "#22c55e" : "#374151";
};

// Volume
volumeSlider.oninput = () => {
  audio.volume = volumeSlider.value;
};

// Skip
backBtn.onclick = () => audio.currentTime -= 5;
forwardBtn.onclick = () => audio.currentTime += 5;

// Format time
function formatTime(t) {
  let m = Math.floor(t / 60);
  let s = Math.floor(t % 60);
  if (s < 10) s = "0" + s;
  return m + ":" + s;
}

// Update time and progress
audio.ontimeupdate = () => {
  progressBar.max = audio.duration || 0;
  progressBar.value = audio.currentTime;

  timeDisplay.textContent =
    formatTime(audio.currentTime) + " / " +
    formatTime(audio.duration || 0);
};

// Seek
progressBar.oninput = () => {
  audio.currentTime = progressBar.value;
};

// Keyboard shortcut
document.onkeydown = (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    playPauseBtn.click();
  }
};