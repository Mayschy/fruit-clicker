// fruit.js
import { explodeEffect } from "./effects.js";
import { playSound } from "./sound.js";
import { addScore } from "./main.js";

const FRUITS = [
  { type: "apple", score: 5, img: "assets/fruits/apple.png" },
  { type: "orange", score: 7, img: "assets/fruits/orange.png" },
  { type: "pineapple", score: 10, img: "assets/fruits/pineapple.png" },
  { type: "watermelon", score: 15, img: "assets/fruits/watermelon.png" },
  { type: "raspberry", score: 12, img: "assets/fruits/raspberry.png" },
];

export class Fruit {
  constructor(container) {
    this.container = container;
    const data = FRUITS[Math.floor(Math.random() * FRUITS.length)];
    this.type = data.type;
    this.score = data.score;

    this.element = document.createElement("img");
    this.element.src = data.img;
    this.element.classList.add("fruit");
    this.element.style.width = "250px";
    this.randomizePosition();

    this.element.addEventListener("click", () => this.destroy());

    container.appendChild(this.element);
  }

  randomizePosition() {
    const maxX = window.innerWidth - 160;
    const maxY = window.innerHeight - 200;
    const x = Math.random() * maxX;
    const y = Math.random() * maxY + 50;
    this.element.style.left = `${x}px`;
    this.element.style.top = `${y}px`;
  }

  destroy() {
    explodeEffect(
      this.element.offsetLeft,
      this.element.offsetTop,
      this.element.src
    );
    playSound("explode");
    addScore(this.score);
    this.element.remove();
    const index = window.fruits.indexOf(this);
    if (index > -1) window.fruits.splice(index, 1);
  }
}
