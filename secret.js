// Five hidden cats. Clicking any of them opens the secret window.

const hiddenCats = [];

function makeHiddenCats() {
  for (let i = 0; i < 5; i++) {
    const cat = el("button", "hidden-cat");
    cat.type = "button";
    cat.setAttribute("aria-label", "Котик");
    const face = el("span", "face");
    const img = el("img");
    img.src = "cats/secret.jpg";
    img.alt = "";
    face.append(img);
    cat.append(face);
    cat.addEventListener("click", () => document.querySelector(".secret").showModal());
    document.querySelector(".hidden-cats").append(cat);
    hiddenCats.push(cat);
  }
  document.querySelector(".secret h2").textContent = secret.title;
  document.querySelector(".secret p").textContent = secret.text;
}

// Cats sit only in free places: beside the title, between rows of cards and under the last line.
function placeHiddenCats() {
  if (!hiddenCats.length) makeHiddenCats();
  const width = document.body.clientWidth;
  const list = document.querySelector(".cards");
  const items = [...list.children];

  const gaps = [];
  items.forEach((item, i) => {
    const next = items[i + 1];
    if (next && next.offsetTop > item.offsetTop) {
      const top = item.offsetTop + item.offsetHeight;
      // the tape sticks out 13px above the next row
      gaps.push(list.offsetTop + (top + next.offsetTop - 13) / 2);
    }
  });

  const places = [[0.7, document.body.clientHeight - 70]];
  if (gaps.length < 4) places.push([0.13, 225]);
  const needed = 5 - places.length;
  const across = [0.79, 0.24, 0.6, 0.36];
  for (let n = 0; n < needed; n++) {
    const gap = Math.floor(((n + 0.5) * gaps.length) / needed);
    places.push([across[n], gaps[gap]]);
  }

  hiddenCats.forEach((cat, i) => {
    cat.style.left = places[i][0] * width + "px";
    cat.style.top = places[i][1] + "px";
  });
}
