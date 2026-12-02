const body = document.querySelector(".background");
let width = body.clientWidth;
let height = body.clientHeight;

window.addEventListener("resize", () => {
  width = body.clientWidth;
  height = body.clientHeight;
});

function createHeart() {
  const heart = document.createElement("span");
  heart.innerText = "❤️";
  heart.style.fontSize = `${Math.floor(Math.random() * 20) + 15}pt`;
  const left = Math.floor(Math.random() * width);
  heart.style.left = `${left}px`;
  heart.classList.add("heart");
  heart.addEventListener("animationend", () => {
    heart.remove();
  });
  body.append(heart);
}

function createHeartParticles() {
  const heart = document.createElement("span");
  heart.innerText = "♥";
  heart.classList.add("particle");
  heart.style.fontSize = `${Math.floor(Math.random() * 10) + 5}pt`;
  heart.style.top = `${Math.floor(Math.random() * height)}px`;
  heart.style.left = `${Math.floor(Math.random() * width)}px`;
  heart.addEventListener("animationend", () => {
    heart.remove();
  });
  body.append(heart);
}

setInterval(() => createHeart(), 300);
setInterval(() => createHeartParticles(), 200);
