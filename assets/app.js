/* M-VAVE FM-1 页面轻交互：演示视频声音控制 & JIANT FM 在线试玩懒加载 */
(() => {
  document.addEventListener("DOMContentLoaded", () => {
    // 1. 演示视频自动播放 & 声音开关
    const video = document.getElementById("hero-demo-video");
    const soundBtn = document.getElementById("video-sound-btn");
    if (video && soundBtn) {
      const updateBtn = () => {
        soundBtn.textContent = video.muted ? "🔊 开启声音" : "🔇 静音";
      };
      updateBtn();
      soundBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        if (video.paused) {
          video.play().catch(() => {});
        }
        updateBtn();
      });
      video.addEventListener("volumechange", updateBtn);
    }

    // 2. 点击载入 JIANT FM 在线试玩 iframe（避免首屏拖慢页面）
    const loadBtn = document.getElementById("load-jiant-btn");
    const embedWrap = document.getElementById("jiant-embed-wrap");
    if (loadBtn && embedWrap) {
      loadBtn.addEventListener("click", () => {
        const iframe = document.createElement("iframe");
        iframe.src = "https://play.thefirmwarehub.com/?fw=jiant";
        iframe.title = "JIANT FM 在线试玩模拟器";
        iframe.allow = "midi; autoplay; cross-origin-isolated";
        iframe.loading = "eager";
        embedWrap.innerHTML = "";
        embedWrap.appendChild(iframe);
      });
    }
  });
})();
