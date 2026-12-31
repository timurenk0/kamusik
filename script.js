const list = document.querySelector(".cards");
const tilts = [-2.5, 1.5, -1, 2.5, 2, -1.5, 3, -2, -1, 2, -3, 1.5];
const tapes = ["#f29bab", "#f7c440", "#8cc7d8", "#ea7a5c"];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Long texts get smaller letters so they fit on the back of the photo.
function fitText(box) {
  let size = 24;
  box.style.fontSize = size + "px";
  while (box.scrollHeight > box.clientHeight && size > 15) {
    size--;
    box.style.fontSize = size + "px";
  }
}

cards.forEach((card, i) => {
  const item = el("li");
  item.style.setProperty("--tilt", tilts[i % 12] + "deg");
  item.style.setProperty("--tape", tapes[(i + Math.floor(i / 4)) % 4]);
  item.style.setProperty("--tape-tilt", -tilts[(i + 3) % 12] * 1.5 + "deg");

  // Tinted until opened for the first time
  item.classList.toggle("unopened", i >= memory.get("opened"));

  const button = el("button", "card");
  button.type = "button";

  const front = el("span", "front");
  const picture = el("span", "picture");
  if (card.photo) {
    const img = el("img");
    img.src = "photos/" + encodeURIComponent(card.photo);
    img.alt = "";
    picture.append(img);
  } else {
    const [color, drawing] = doodles[i % 12];
    picture.style.background = color;
    picture.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${drawing}</svg>`;
  }
  front.append(picture, el("span", "month", card.month));

  const back = el("span", "back");
  const text = el("span", "text");
  text.append(el("span", "", card.text.trim()));
  back.append(el("span", "when", card.month), el("span", "title", card.title), text);

  function show(turned) {
    button.classList.toggle("turned", turned);
    button.setAttribute("aria-expanded", turned);
    front.setAttribute("aria-hidden", turned);
    back.setAttribute("aria-hidden", !turned);
  }
  button.addEventListener("click", () => {
    if (button.classList.contains("turned")) show(false);
    else if (mayOpen(i)) {
      item.classList.remove("unopened");
      show(true);
    }
  });
  show(false);

  button.append(front, back);
  item.append(button, el("span", "tape"));
  list.append(item);
});

// String of lights along the top
function drawLights() {
  const svg = document.querySelector(".lights");
  const width = document.documentElement.clientWidth;
  const loops = Math.max(2, Math.round(width / 260));
  const step = width / loops;
  const colors = ["#f7c440", "#ea5f63", "#8cc7d8", "#f29bab"];
  let wire = "M0 8", bulbs = "", n = 0;
  for (let i = 0; i < loops; i++) {
    wire += ` Q${(i + 0.5) * step} 84 ${(i + 1) * step} 8`;
    for (const t of [0.14, 0.38, 0.62, 0.86]) {
      const x = (i + t) * step;
      const y = 8 + 2 * t * (1 - t) * 76 + 9;
      bulbs += `<ellipse cx="${x}" cy="${y}" rx="6" ry="9" fill="${colors[n % 4]}" style="animation-delay:-${(n * 1.3) % 6}s"/>`;
      n++;
    }
  }
  svg.innerHTML = `<path d="${wire}"/>${bulbs}`;
}

// Cats scattered over the whole background
function drawCats() {
  const box = document.querySelector(".cats");
  const cell = 205;
  const columns = Math.ceil(box.clientWidth / cell) + 1;
  const rows = Math.ceil(box.clientHeight / cell);
  if (box.dataset.size === columns + "x" + rows) return;
  box.dataset.size = columns + "x" + rows;
  box.replaceChildren();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      const cat = el("img");
      cat.src = `cats/${((c + r * 2) % 5) + 1}.jpg`;
      cat.alt = "";
      cat.style.left = (c - (r % 2) / 2) * cell + "px";
      cat.style.top = r * cell + 10 + "px";
      cat.style.transform = `rotate(${tilts[(c * 5 + r * 3) % 12] * 5}deg)`;
      box.append(cat);
    }
  }
}

function layout() {
  drawLights();
  drawCats();
  placeHiddenCats();
  document.querySelectorAll(".text").forEach(fitText);
}
layout();
document.fonts.ready.then(layout);
window.addEventListener("resize", layout);

// Snow
const snow = document.querySelector(".snow");
for (let i = 0; i < 35; i++) {
  const flake = el("i");
  const size = 3 + Math.random() * 5;
  flake.style.width = flake.style.height = size + "px";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.animationDuration = 9 + Math.random() * 12 + "s";
  flake.style.animationDelay = -Math.random() * 20 + "s";
  snow.append(flake);
}
