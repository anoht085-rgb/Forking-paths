(function () {
  const host = document.querySelector("#echo");
  const fallback = document.querySelector("#fallback");
  const mode = document.body.dataset.mode || "cover";
  if (!host || !fallback) return;

  const pages = ["index.html", "garden.html", "ruins.html", "sand.html"];
  const quote = fallback.textContent.trim();

  function presetFor(mode) {
    if (mode === "garden") return { layers: 28, spreadX: 220, spreadY: 160, biasY: 0.25 };
    if (mode === "ruins")  return { layers: 30, spreadX: 120, spreadY: 260, biasY: 0.55 };
    if (mode === "sand")   return { layers: 38, spreadX:  70, spreadY: 420, biasY: 0.85 };
    return { layers: 26, spreadX: 180, spreadY: 240, biasY: 0.55 };
  }

  let layers = [];
  let base = [];

  function build() {
    host.innerHTML = "";
    layers = [];
    base = [];

    const p = presetFor(mode);

    for (let i = 0; i < p.layers; i++) {
      const t = i / (p.layers - 1);

      const el = document.createElement("div");
      el.className = "layer";
      el.textContent = quote;

      const dx = (Math.random() * 2 - 1) * (t * p.spreadX);
      const dy = (Math.random() * 2 - 1) * (t * p.spreadY) + (t * p.spreadY * p.biasY);
      const rot = (Math.random() * 2 - 1) * (0.6 * t);

      el.style.transform =
        `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${rot}deg)`;

      // black ink opacity ramp
      const alpha = 0.04 + t * 0.34;
      el.style.color = `rgba(0,0,0,${alpha})`;

      host.appendChild(el);
      layers.push(el);
      base.push({ dx, dy, rot });
    }

    // final text stays centered
    fallback.style.transform = "translate(-50%, -50%)";
  }

  // click anywhere = fork (regenerate)
  window.addEventListener("click", (e) => {
    if (e.target && e.target.tagName === "A") return;
    build();
  });

  // parallax on mouse move
  window.addEventListener("mousemove", (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const mx = (e.clientX - cx) / cx;
    const my = (e.clientY - cy) / cy;

    layers.forEach((el, i) => {
      const depth = i / Math.max(1, layers.length - 1);
      const px = mx * 18 * depth;
      const py = my * 18 * depth;
      const b = base[i];

      el.style.transform =
        `translate(calc(-50% + ${b.dx + px}px), calc(-50% + ${b.dy + py}px)) rotate(${b.rot}deg)`;
    });
  });

  // hold space = reveal links
  function setReveal(on) {
    document.body.classList.toggle("reveal", on);
  }

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      setReveal(true);
    }
    if (e.key.toLowerCase() === "f") {
      const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
      const options = pages.filter(p => p !== current);
      location.href = options[Math.floor(Math.random() * options.length)];
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") setReveal(false);
  });

  build();
})();




