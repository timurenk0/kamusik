// Photo booth in the secret window: the camera, cat ears, a nose, whiskers and a cat in the corner.
// The photo is only drawn on this page. It is not sent or stored anywhere.

const booth = document.querySelector(".booth");
const picture = booth.querySelector("canvas");
const pen = picture.getContext("2d");
const hint = booth.querySelector(".hint");
const video = document.createElement("video");
video.muted = true;
video.playsInline = true;

const cornerCat = new Image();
cornerCat.src = "cats/selfie.jpg";

let stream = null;
let detector = null;
let detectorLoading = null;
let face = null; // where the cat face goes, in picture pixels
let visit = 0; // goes up each time the booth opens or closes

const button = (name) => booth.querySelector("." + name);

function showStep(step) {
  booth.dataset.step = step;
  secretWindow.classList.toggle("in-booth", step !== "start");
}

// Finds faces right in the browser. If it cannot load, the ears can be dragged by hand.
function loadDetector() {
  detectorLoading ||= (async () => {
    const { FaceDetector } = await import("./face/vision_bundle.mjs");
    const base = new URL("face/", document.baseURI).href;
    detector = await FaceDetector.createFromOptions(
      { wasmLoaderPath: base + "vision_wasm_internal.js", wasmBinaryPath: base + "vision_wasm_internal.wasm" },
      { baseOptions: { modelAssetPath: base + "face.tflite" }, runningMode: "VIDEO" });
  })().catch(() => { detectorLoading = null; });
  return detectorLoading;
}

async function openCamera() {
  const mine = ++visit;
  hint.textContent = "Разреши доступ к камере...";
  try {
    const camera = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false,
    });
    if (mine !== visit) return camera.getTracks().forEach((track) => track.stop());
    stream = camera;
    video.srcObject = stream;
    await video.play();
  } catch {
    if (mine !== visit) return;
    closeCamera();
    hint.textContent = "Камера не включилась. Разреши доступ к ней в настройках браузера и попробуй ещё раз.";
    return;
  }
  if (mine !== visit) return;
  face = { x: picture.width / 2, y: picture.height * 0.45, noseX: 0, noseY: 78, size: 130, turn: 0, found: false };
  showStep("live");
  hint.textContent = "Ищу твою мордочку...";
  loadDetector().then(() => {
    // give it a moment, then offer to do it by hand
    setTimeout(() => {
      if (mine === visit && !face.found) hint.textContent = "Не вижу лица. Перетащи ушки пальцем на место.";
    }, detector ? 3000 : 0);
  });
  requestAnimationFrame(() => drawLive(mine));
}

function closeCamera() {
  visit++;
  stream?.getTracks().forEach((track) => track.stop());
  stream = null;
  video.srcObject = null;
  hint.textContent = "Понадобится камера. Фото никуда не отправляется.";
  showStep("start");
}

// Fills the picture with the middle of the camera frame, mirrored like a selfie
function frame() {
  const scale = Math.max(picture.width / video.videoWidth, picture.height / video.videoHeight);
  const width = video.videoWidth * scale;
  const height = video.videoHeight * scale;
  return { left: (picture.width - width) / 2, top: (picture.height - height) / 2, width, height };
}

function followFace() {
  if (!detector) return;
  let points;
  try {
    points = detector.detectForVideo(video, performance.now()).detections[0]?.keypoints;
  } catch { return; }
  if (!points) return;

  const f = frame();
  const [a, b, nose] = points.map((p) => ({ x: picture.width - (f.left + p.x * f.width), y: f.top + p.y * f.height }));
  const [left, right] = a.x < b.x ? [a, b] : [b, a];
  const turn = Math.atan2(right.y - left.y, right.x - left.x);
  const x = (left.x + right.x) / 2;
  const y = (left.y + right.y) / 2;
  const dx = nose.x - x;
  const dy = nose.y - y;
  const now = {
    x, y, turn,
    size: Math.hypot(right.x - left.x, right.y - left.y),
    noseX: dx * Math.cos(turn) + dy * Math.sin(turn),
    noseY: dy * Math.cos(turn) - dx * Math.sin(turn),
  };
  // move softly, so the ears do not shake
  const pull = face.found ? 0.45 : 1;
  for (const key in now) face[key] += (now[key] - face[key]) * pull;
  if (!face.found) hint.textContent = "Держи телефон подальше, чтобы ушки поместились.";
  face.found = true;
}

function drawEar(side, s) {
  pen.save();
  pen.scale(side, 1);
  pen.fillStyle = "#211f24";
  pen.strokeStyle = "#0d0c0f";
  pen.lineWidth = s * 0.05;
  pen.beginPath();
  pen.moveTo(s * 0.28, -s * 1.42);
  pen.quadraticCurveTo(s * 0.62, -s * 2.35, s * 1.12, -s * 2.62);
  pen.quadraticCurveTo(s * 1.46, -s * 1.85, s * 1.24, -s * 0.98);
  pen.quadraticCurveTo(s * 0.82, -s * 1.42, s * 0.28, -s * 1.42);
  pen.fill();
  pen.stroke();
  pen.fillStyle = "#e3a3ad";
  pen.beginPath();
  pen.moveTo(s * 0.58, -s * 1.5);
  pen.quadraticCurveTo(s * 0.8, -s * 2.1, s * 1.07, -s * 2.3);
  pen.quadraticCurveTo(s * 1.25, -s * 1.8, s * 1.12, -s * 1.28);
  pen.quadraticCurveTo(s * 0.88, -s * 1.5, s * 0.58, -s * 1.5);
  pen.fill();
  // white fluff
  pen.strokeStyle = "#fff";
  pen.lineWidth = s * 0.035;
  pen.beginPath();
  for (const [x, tipX, tipY] of [[0.7, 0.84, 1.82], [0.84, 0.97, 1.92], [0.98, 1.08, 1.78]]) {
    pen.moveTo(s * x, -s * 1.42);
    pen.lineTo(s * tipX, -s * tipY);
  }
  pen.stroke();
  pen.restore();
}

function drawCatFace() {
  const s = face.size;
  pen.save();
  pen.translate(face.x, face.y);
  pen.rotate(face.turn);
  pen.lineCap = pen.lineJoin = "round";
  drawEar(-1, s);
  drawEar(1, s);

  pen.translate(face.noseX, face.noseY);
  // whiskers: white with a dark edge, so they show on any skin and light
  for (const [color, width] of [["#211f24", 0.06], ["#fff", 0.03]]) {
    pen.strokeStyle = color;
    pen.lineWidth = s * width;
    pen.beginPath();
    for (const side of [-1, 1]) {
      for (const [y, end] of [[0.12, -0.08], [0.24, 0.24], [0.36, 0.56]]) {
        pen.moveTo(side * s * 0.45, s * y);
        pen.quadraticCurveTo(side * s * 0.95, s * (y + end) / 2 - s * 0.05, side * s * 1.45, s * end);
      }
    }
    pen.stroke();
  }
  pen.fillStyle = "#211f24";
  pen.beginPath();
  pen.moveTo(-s * 0.2, -s * 0.1);
  pen.quadraticCurveTo(0, -s * 0.2, s * 0.2, -s * 0.1);
  pen.quadraticCurveTo(s * 0.16, s * 0.08, 0, s * 0.15);
  pen.quadraticCurveTo(-s * 0.16, s * 0.08, -s * 0.2, -s * 0.1);
  pen.fill();
  pen.fillStyle = "#ffffff99";
  pen.beginPath();
  pen.ellipse(-s * 0.07, -s * 0.08, s * 0.05, s * 0.025, -0.3, 0, 7);
  pen.fill();
  pen.restore();
}

function drawCornerCat() {
  if (!cornerCat.naturalWidth) return;
  const r = 105;
  const x = r + 22;
  const y = picture.height - r - 22;
  const side = Math.min(cornerCat.naturalWidth, cornerCat.naturalHeight);
  pen.save();
  pen.beginPath();
  pen.arc(x, y, r + 8, 0, 7);
  pen.fillStyle = "#fff";
  pen.fill();
  pen.beginPath();
  pen.arc(x, y, r, 0, 7);
  pen.clip();
  pen.drawImage(cornerCat, (cornerCat.naturalWidth - side) / 2, (cornerCat.naturalHeight - side) / 2, side, side, x - r, y - r, r * 2, r * 2);
  pen.restore();
}

function drawLive(mine) {
  if (mine !== visit || booth.dataset.step !== "live") return;
  if (video.videoWidth) {
    followFace();
    const f = frame();
    pen.save();
    pen.translate(picture.width, 0);
    pen.scale(-1, 1);
    pen.drawImage(video, f.left, f.top, f.width, f.height);
    pen.restore();
    drawCatFace();
    drawCornerCat();
  }
  requestAnimationFrame(() => drawLive(mine));
}

function takePhoto() {
  showStep("done"); // the picture stops moving
  visit++;
  stream?.getTracks().forEach((track) => track.stop());
  stream = null;
  hint.textContent = "Мур! Какая красивая кошечка.";
}

function savePhoto() {
  try {
    picture.toBlob(async (blob) => {
      const file = new File([blob], "kamusik-2027.jpg", { type: "image/jpeg" });
      if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file] }); return; } catch (error) {
          if (error.name === "AbortError") return;
        }
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = file.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    }, "image/jpeg", 0.92);
  } catch {
    // browsers block saving when the page is opened as a file
    hint.textContent = "Сохранить фото можно только на настоящем сайте.";
  }
}

// Until a face is found, the ears follow the finger
picture.addEventListener("pointermove", (event) => {
  if (!face || face.found || !event.buttons) return;
  const box = picture.getBoundingClientRect();
  face.x += event.movementX * picture.width / box.width;
  face.y += event.movementY * picture.height / box.height;
});

button("open").addEventListener("click", openCamera);
button("snap").addEventListener("click", takePhoto);
button("save").addEventListener("click", savePhoto);
button("again").addEventListener("click", openCamera);
secretWindow.addEventListener("close", closeCamera);
closeCamera();
