export const clickSound = document.getElementById('clickSound');
export const bonusSound = document.getElementById('bonusSound');
export const endSound = document.getElementById('endSound');
export const soundToggle = document.getElementById('soundToggle');

const menu = document.getElementById('menu');
const game = document.getElementById('game');
const endScreen = document.getElementById('endScreen');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const finalScoreDisplay = document.getElementById('finalScore');
const bestScoreDisplay = document.getElementById('bestScore');

export function updateUI(type, value) {
  if (type === 'score') scoreDisplay.textContent = value;
  if (type === 'time') timeDisplay.textContent = value;
}

export function showMenu() {
  menu.classList.remove('hidden');
  game.classList.add('hidden');
  endScreen.classList.add('hidden');
}

export function showGame() {
  menu.classList.add('hidden');
  game.classList.remove('hidden');
  endScreen.classList.add('hidden');
}

export function showEndScreen(score, bestScore) {
  game.classList.add('hidden');
  endScreen.classList.remove('hidden');
  finalScoreDisplay.textContent = score;
  bestScoreDisplay.textContent = bestScore;
}

export function playSound(type) {
  if (!soundToggle.checked) return;
  const sounds = { clickSound, bonusSound, endSound };
  const sound = sounds[type];
  if (sound) {
    sound.currentTime = 0;
    sound.play();
  }
}
