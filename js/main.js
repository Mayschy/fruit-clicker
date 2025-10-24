import { Fruit } from "./fruit.js";
import { showGame, showMenu, showEndScreen } from "./ui.js";
import { playSound, playBgMusic, stopBgMusic } from "./sound.js";

let score = 0;
let timeLeft = 20;
let timer = null;
let spawnInterval = null;

window.fruits = [];
const fruits = window.fruits;

let bestScore = localStorage.getItem("bestScore") || 0;

const container = document.getElementById("game");

export function startGame() {
  score = 0;
  timeLeft = 20;
  updateScore();
  updateTime();
  showGame();

  spawnInterval = setInterval(() => {
    if (fruits.length < 25) {
      fruits.push(new Fruit(container));
    }
  }, 450);

  timer = setInterval(() => {
    timeLeft--;
    updateTime();
    if (timeLeft <= 0) endGame();
  }, 1000);

  playBgMusic();
}

export function addScore(amount) {
  score += amount;
  updateScore();
}

function updateScore() {
  document.getElementById("score").textContent = score;
}

function updateTime() {
  document.getElementById("time").textContent = timeLeft;
}

function endGame() {
  clearInterval(timer);
  clearInterval(spawnInterval);
  fruits.forEach((f) => f.element.remove());
  fruits.length = 0;

  stopBgMusic();
  playSound("gameover");

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("bestScore", bestScore);
  }

  showEndScreen(score, bestScore);
}

document.getElementById("startBtn").addEventListener("click", () => {
  playSound("click");
  startGame();
});
document.getElementById("replayBtn").addEventListener("click", () => {
  playSound("click");
  showMenu();
});
