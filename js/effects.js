export function explodeEffect(x, y, fruitImg) {
  const pieces = 15 + Math.floor(Math.random() * 10); // 15–25
  for (let i = 0; i < pieces; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.position = "absolute";
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    particle.style.width = `${40 + Math.random() * 30}px`;
    particle.style.height = `${40 + Math.random() * 30}px`;
    particle.style.backgroundImage = `url(${fruitImg})`;
    particle.style.backgroundSize = "cover";
    particle.style.backgroundPosition = `${Math.random() * 80}% ${
      Math.random() * 80
    }%`;
    particle.style.borderRadius = `${10 + Math.random() * 20}%`;
    particle.style.pointerEvents = "none";
    particle.style.zIndex = 1000;

    document.body.appendChild(particle);

    const dx = (Math.random() - 0.5) * 400;
    const dy = (Math.random() - 0.5) * 400;
    const rot = Math.random() * 720;
    const scale = 0.4 + Math.random() * 0.5;
    const duration = 1200 + Math.random() * 600;

    particle.animate(
      [
        { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 },
        {
          transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(${rot}deg)`,
          opacity: 0,
        },
      ],
      {
        duration,
        easing: "ease-out",
      }
    ).onfinish = () => particle.remove();
  }
}
