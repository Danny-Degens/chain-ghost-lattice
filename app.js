const grid = document.getElementById("grid");
const feed = document.getElementById("feed");
const ghostDensity = document.getElementById("ghostDensity");
const signalDrift = document.getElementById("signalDrift");
const chatterBloom = document.getElementById("chatterBloom");
const reroll = document.getElementById("reroll");

const labels = ["whale trace", "mempool hiss", "social echo", "token flare", "oracle murmur", "liquidity wake"];

function seeded(value) {
  const x = Math.sin(value) * 10000;
  return x - Math.floor(x);
}

function render() {
  grid.innerHTML = "";
  feed.innerHTML = "";
  const cells = 72;
  let burst = 0;

  for (let i = 0; i < cells; i++) {
    const n = seeded(i * 17.31 + Date.now() / 90000);
    const tile = document.createElement("div");
    tile.className = "tile";
    const hue = n > 0.74 ? "var(--high)" : n > 0.42 ? "var(--med)" : "var(--low)";
    tile.style.background = `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.22), transparent 24%), linear-gradient(180deg, ${hue}, rgba(4,7,13,0.92))`;
    tile.style.boxShadow = `0 0 ${8 + n * 32}px ${hue}55 inset, 0 0 ${n * 20}px ${hue}33`;
    grid.appendChild(tile);
    if (n > 0.74) burst++;
  }

  const density = Math.round(42 + burst * 1.8);
  const drift = Math.round(11 + seeded(burst + 2) * 67);
  const bloom = Math.round(23 + seeded(burst + 8) * 70);
  ghostDensity.textContent = `${density}%`;
  signalDrift.textContent = `${drift} bpm`;
  chatterBloom.textContent = `${bloom} pts`;

  labels.slice(0, 4).forEach((label, index) => {
    const n = seeded(index + burst);
    const li = document.createElement("li");
    li.innerHTML = `<span>${label}</span><strong>${Math.round(n * 900) + 100}</strong>`;
    feed.appendChild(li);
  });
}

reroll.addEventListener("click", render);
render();
