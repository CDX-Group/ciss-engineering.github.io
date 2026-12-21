(function () {
  if (window.__cissSnowInit) return;
  window.__cissSnowInit = true;

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const style = document.createElement("style");
  style.textContent = `
    #ciss-snow-layer {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100dvh;
      pointer-events: none;
      z-index: 9990;
      overflow: hidden;
    }
    .ciss-flake {
      position: fixed;
      top: -16px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #ffffff, rgba(255, 255, 255, 0.72));
      box-shadow: 0 0 6px rgba(255, 255, 255, 0.55);
      pointer-events: none;
      will-change: transform, opacity;
      animation-name: cissSnowFall, cissSnowSway;
      animation-timing-function: linear, ease-in-out;
      animation-iteration-count: infinite, infinite;
    }
    @keyframes cissSnowFall {
      0% { top: -18px; }
      100% { top: 104dvh; }
    }
    @keyframes cissSnowSway {
      0%, 100% { transform: translateX(0px); }
      50% { transform: translateX(var(--sway, 18px)); }
    }
  `;
  document.head.appendChild(style);

  const layer = document.createElement("div");
  layer.id = "ciss-snow-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  const isMobile = window.innerWidth < 640;
  const count = isMobile ? 26 : 48;

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "ciss-flake";

    const size = (Math.random() * 4.5 + 2.5).toFixed(1);
    const left = (Math.random() * 100).toFixed(2);
    const fallDuration = (Math.random() * 9 + 8).toFixed(2);
    const swayDuration = (Math.random() * 3.5 + 2.5).toFixed(2);
    const delay = -(Math.random() * 14).toFixed(2);
    const opacity = (Math.random() * 0.55 + 0.35).toFixed(2);
    const sway = ((Math.random() * 26 + 10) * (Math.random() < 0.5 ? -1 : 1)).toFixed(1) + "px";

    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${left}vw`;
    flake.style.opacity = opacity;
    flake.style.setProperty("--sway", sway);
    flake.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
    flake.style.animationDelay = `${delay}s, ${delay}s`;

    layer.appendChild(flake);
  }
})();
