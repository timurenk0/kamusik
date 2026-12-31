// Cards open at midnight in Baku, and only in order.
// The secret: early tries show error codes 12, 11 ... 1, 0. After 0 the cards open anyway.
// To start over while testing, open the page with ?reset at the end of the address.

const newYear = new Date("2027-01-01T00:00:00+04:00").getTime();

// Remembered in the browser, so a page refresh does not start over.
const memory = {
  get(key) {
    try { return Number(localStorage.getItem("kamusik-" + key)) || this[key] || 0; } catch { return this[key] || 0; }
  },
  set(key, value) {
    this[key] = value;
    try { localStorage.setItem("kamusik-" + key, value); } catch {}
  },
};

if (new URLSearchParams(location.search).has("reset")) {
  memory.set("tries", 0);
  memory.set("opened", 0);
  memory.set("cats", 0);
  memory.set("consent", 0);
}

function say(title, text, code) {
  const dialog = document.querySelector(".error");
  dialog.querySelector("h2").textContent = title;
  dialog.querySelector("p").textContent = text;
  dialog.querySelector(".code").textContent = code;
  dialog.showModal();
}

function mayOpen(i) {
  const tries = memory.get("tries");
  if (Date.now() < newYear && tries < 13) {
    memory.set("tries", tries + 1);
    say("Ошибка", "Ещё рано! Подожди до Нового года.", "Код ошибки: " + (12 - tries));
    return false;
  }
  const opened = memory.get("opened");
  if (i > opened) {
    say("Не так быстро", `Сначала открой ${cards[opened].month.toLowerCase()}.`, "");
    return false;
  }
  if (i === opened) memory.set("opened", opened + 1);
  return true;
}

function tick() {
  const timer = document.querySelector(".timer");
  const left = Math.ceil((newYear - Date.now()) / 1000);
  if (left <= 0) {
    timer.textContent = "Новый год наступил! Начни с января.";
    return;
  }
  const parts = [[Math.floor(left / 3600), "ч"], [Math.floor(left / 60) % 60, "мин"], [left % 60, "с"]];
  timer.innerHTML = "До Нового года в Баку<br>" +
    parts.map(([n, unit]) => `<b>${String(n).padStart(2, "0")}</b> ${unit}`).join(" ");
  setTimeout(tick, 1000 - (Date.now() % 1000));
}
tick();
