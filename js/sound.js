export const sounds = {
  click: new Audio("assets/sounds/click.wav"),
  explode: new Audio("assets/sounds/explode.mp3"),
  gameover: new Audio("assets/sounds/gameover.mp3"),
};

sounds.explode.volume = 0.2;

export const bgMusics = [
  new Audio("assets/sounds/bg-music1.mp3"),
  new Audio("assets/sounds/bg-music2.mp3")
];

let currentBgMusic = null;
export const soundToggle = document.getElementById("soundToggle");

export function playSound(name) {
  if (!soundToggle.checked) return;
  const sound = sounds[name];
  if (sound) {
    sound.currentTime = 0;
    sound.play();
  }
}

export function playBgMusic() {
  if (!soundToggle.checked) return;
  if (currentBgMusic) {
    currentBgMusic.pause();
    currentBgMusic.currentTime = 0;
  }
  currentBgMusic = bgMusics[Math.floor(Math.random() * bgMusics.length)];
  currentBgMusic.loop = true;
  currentBgMusic.volume = 0.4;
  currentBgMusic.play().catch(() => {});
}

export function stopBgMusic() {
  if (currentBgMusic) {
    currentBgMusic.pause();
    currentBgMusic.currentTime = 0;
  }
}
