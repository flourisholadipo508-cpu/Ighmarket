// Christmas decorations for Bamtol World.
// To remove: delete this file and its <script> line in index.html.
(function () {
  // Switches itself off at the start of 1 January 2027
  if (Date.now() >= new Date("2027-01-01T00:00:00+01:00").getTime()) return;

  const style = document.createElement("style");
  style.textContent = `
    .logo-container { position: relative; }
    .xmas-hat {
      position: absolute; left: -9px; top: -9px; width: 30px; height: 26px;
      transform: rotate(-20deg); pointer-events: none;
    }
    .xmas-lights {
            position: fixed; top: 0; left: 0; width: 100%; z-index: 2000;
      display: flex; justify-content: space-around;
      border-top: 1px solid #2f5d3a; pointer-events: none;
    }
    .xmas-lights i {
      width: 7px; height: 11px; border-radius: 50%;
      background: currentColor; box-shadow: 0 0 8px currentColor;
      animation: xmasBlink 1.6s ease-in-out infinite;
    }
    .xmas-lights i:nth-child(4n+1) { color: #e53935; }
    .xmas-lights i:nth-child(4n+2) { color: #d4af37; animation-delay: .4s; }
    .xmas-lights i:nth-child(4n+3) { color: #2e9e4f; animation-delay: .8s; }
    .xmas-lights i:nth-child(4n+4) { color: #3b82f6; animation-delay: 1.2s; }
    @keyframes xmasBlink { 50% { opacity: .35; } }
    .xmas-snow {
      position: fixed; top: -20px; z-index: 900; pointer-events: none;
      color: #d9c27a; opacity: .7; animation: xmasFall linear infinite;
    }
    @keyframes xmasFall { to { transform: translate(30px, 110vh) rotate(360deg); } }
    .xmas-greeting { color: #d4af37; margin-bottom: 6px; }
    @media (prefers-reduced-motion: reduce) {
      .xmas-snow { display: none; }
      .xmas-lights i { animation: none; }
    }
  `;
  document.head.appendChild(style);

  // Santa hat on the logo
  document.querySelector(".logo-container")?.insertAdjacentHTML("beforeend", `
    <svg class="xmas-hat" viewBox="0 0 40 34" aria-hidden="true">
      <path d="M6 26C8 10 18 2 27 5c6 2 9 8 9 15l-6-6c-1 4-1 8 0 12z" fill="#c62828"/>
      <rect x="3" y="24" width="30" height="8" rx="4" fill="#fff"/>
      <circle cx="35" cy="21" r="4.5" fill="#fff"/>
    </svg>`);

  // Fairy lights under the header
  const header = document.querySelector("header");
  if (header) {
    const lights = document.createElement("div");
    lights.className = "xmas-lights";
    lights.innerHTML = "<i></i>".repeat(window.innerWidth < 600 ? 14 : 36);
    header.appendChild(lights);
  }

  // Gentle snowfall
  for (let i = 0; i < 20; i++) {
    const flake = document.createElement("span");
    flake.className = "xmas-snow";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 95 + "vw";
    flake.style.fontSize = 8 + Math.random() * 10 + "px";
    flake.style.animationDuration = 8 + Math.random() * 10 + "s";
    flake.style.animationDelay = -Math.random() * 18 + "s";
    document.body.appendChild(flake);
  }

  // Footer greeting
  document.querySelector("footer")?.insertAdjacentHTML(
    "afterbegin",
    '<p class="xmas-greeting">🎄 Merry Christmas from IGH Market 🎄</p>'
  );
})();
