// A consent banner (cookies + camera). If Kamilla allows, we take one photo
// from the front camera and show it on the page. The photo never leaves the
// browser: it is drawn onto a canvas and displayed here, not sent anywhere.

(function () {
  const banner = document.querySelector(".consent");
  const slot = document.querySelector(".selfie");
  if (!banner || !slot) return;

  // Show the banner only until a choice is made and remembered.
  if (!memory.get("consent")) banner.hidden = false;

  banner.querySelector(".consent-no").addEventListener("click", () => {
    memory.set("consent", 1); // choice remembered, camera not used
    banner.hidden = true;
  });

  banner.querySelector(".consent-yes").addEventListener("click", async () => {
    memory.set("consent", 1);
    banner.hidden = true;
    await takePhoto();
  });

  async function takePhoto() {
    if (!navigator.mediaDevices?.getUserMedia) {
      show(null, "Камера недоступна в этом браузере.");
      return;
    }
    // The browser shows its own permission prompt here; nothing happens without it.
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
    } catch {
      show(null, "Без камеры тоже хорошо 💛");
      return;
    }
    try {
      const video = el("video");
      video.srcObject = stream;
      video.muted = true;
      video.playsInline = true;
      await video.play();
      if (!video.videoWidth) {
        await new Promise((r) => video.addEventListener("loadedmetadata", r, { once: true }));
      }
      const canvas = el("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      // Mirror it, so it looks the way a selfie should.
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0);
      show(canvas.toDataURL("image/jpeg", 0.9));
    } catch {
      show(null, "Не получилось сделать фото.");
    } finally {
      stream.getTracks().forEach((track) => track.stop()); // turn the camera off right away
    }
  }

  function show(dataUrl, note) {
    slot.textContent = "";
    if (dataUrl) {
      const img = el("img");
      img.src = dataUrl;
      img.alt = "Фото с камеры";
      slot.append(el("p", "selfie-caption", "Привет, Камусик! 💛"), img);
    } else if (note) {
      slot.append(el("p", "selfie-caption", note));
    }
    slot.hidden = false;
  }
})();
