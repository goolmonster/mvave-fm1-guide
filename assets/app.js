/* M-VAVE FM-1 页面轻交互：演示视频尽量默认开声播放 + 首次任意点击自动开声 */
(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("hero-demo-video");
    const soundBtn = document.getElementById("video-sound-btn");
    if (!video || !soundBtn) return;

    const updateBtn = () => {
      soundBtn.textContent = video.muted ? "🔊 开启声音" : "🔇 静音";
    };

    const tryAutoplayWithSound = async () => {
      video.muted = false;
      try {
        await video.play();
      } catch (_) {
        // 浏览器策略阻止带声自动播放时，先静音自动播放，并在用户首次点击页面时自动开声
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
