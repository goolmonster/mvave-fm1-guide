/* M-VAVE FM-1 : contrôle du son vidéo (tentative avec son, puis déblocage au premier clic) */
(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("hero-demo-video");
    const soundBtn = document.getElementById("video-sound-btn");
    if (!video || !soundBtn) return;

    const isFr = (document.documentElement.lang || "").toLowerCase().startsWith("fr");
    const LABEL_UNMUTE = isFr ? "🔊 Activer le son" : "🔊 开启声音";
    const LABEL_MUTE = isFr ? "🔇 Couper le son" : "🔇 静音";

    const updateBtn = () => {
      soundBtn.textContent = video.muted ? LABEL_UNMUTE : LABEL_MUTE;
    };

    const tryAutoplayWithSound = async () => {
      video.muted = false;
      try {
        await video.play();
      } catch (_) {
        video.muted = true;
        video.play().catch(() => {});
        const unlockSound = (ev) => {
          if (ev.target === soundBtn) return;
          video.muted = false;
          if (video.paused) {
            video.play().catch(() => {});
          }
          updateBtn();
          document.removeEventListener("pointerdown", unlockSound);
          document.removeEventListener("keydown", unlockSound);
        };
        document.addEventListener("pointerdown", unlockSound, { once: true });
        document.addEventListener("keydown", unlockSound, { once: true });
      }
      updateBtn();
    };

    soundBtn.addEventListener("click", () => {
      video.muted = !video.muted;
      if (video.paused) {
        video.play().catch(() => {});
      }
      updateBtn();
    });

    video.addEventListener("volumechange", updateBtn);
    tryAutoplayWithSound();
  });
})();
