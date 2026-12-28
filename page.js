"use strict";
(() => {
  const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)");
  root.classList.add("js");

  // ---- the wall comes undone, he wakes up behind it: one scroll position drives everything
  const hero = document.querySelector(".hero"), stage = document.querySelector(".stage"), under = document.querySelector(".under"), canvas = document.querySelector("canvas.face"), pen = canvas.getContext("2d");
  const COUNT = 24, frames = []; let asked = false, queued = false, shown = -1, size = "";
  const span = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a))), soft = v => v * v * (3 - 2 * v);
  function load() {
    if (asked || calm.matches) return; asked = true;
    for (let i = 0; i < COUNT; i++) { const f = new Image(); f.decoding = "async"; f.src = `assets/eyes/${String(i + 1).padStart(2, "0")}.webp`; f.onload = () => { shown = -1; ask(); }; frames.push(f); }
  }
  function draw(want) {
    const w = Math.min(1920, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.5))), h = Math.round(w * canvas.clientHeight / Math.max(1, canvas.clientWidth));
    if (!w || !h) return;
    // The nearest frame that has arrived stands in for one that has not.
    let f = null, at = want; for (let d = 0; d < COUNT && !f; d++) for (const i of [want - d, want + d]) if (frames[i] && frames[i].complete && frames[i].naturalWidth) { f = frames[i]; at = i; break; }
    if (!f || (at === shown && size === `${w}x${h}`)) return;
    if (size !== `${w}x${h}`) { canvas.width = w; canvas.height = h; size = `${w}x${h}`; }
    shown = at;
    const k = Math.max(w / f.naturalWidth, h / f.naturalHeight), dw = f.naturalWidth * k, dh = f.naturalHeight * k;
    pen.drawImage(f, Math.min(0, Math.max(w - dw, w / 2 - dw * .41)), (h - dh) / 2, dw, dh);
  }
  function move() {
    queued = false;
    if (calm.matches) return;
    const box = hero.getBoundingClientRect(), room = box.height - innerHeight; if (room <= 0 || box.bottom < -50) return;
    const at = Math.min(1, Math.max(0, -box.top / room)), go = soft(span(at, .04, .5));
    stage.style.setProperty("--go", go.toFixed(4)); stage.style.setProperty("--face", span(at, .02, .2).toFixed(3));
    stage.style.setProperty("--wake", span(at, .66, .73).toFixed(3)); stage.style.setProperty("--wake2", span(at, .76, .83).toFixed(3));
    under.classList.toggle("gone", go > .2);
    draw(Math.round(span(at, .42, .68) * (COUNT - 1)));
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(move); } }
  addEventListener("scroll", () => { load(); ask(); }, { passive: true }); addEventListener("resize", ask); calm.addEventListener("change", () => { load(); ask(); });
  addEventListener("load", () => {
    setTimeout(load, 300);
    // The tall opening is added after the browser has jumped to a shared #link, so jump again.
    const to = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (to) to.scrollIntoView({ behavior: "instant" });
  }); ask();

  // ---- films open over the page; without this script the links simply open the file
  const box = document.querySelector("dialog"), film = box.querySelector("video");
  if (box.showModal) {
    for (const link of document.querySelectorAll("[data-film]")) link.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); box.classList.toggle("tall", "tall" in link.dataset); film.src = link.getAttribute("href"); box.showModal(); film.play().catch(() => {});
    });
    box.querySelector(".shut").addEventListener("click", () => box.close());
    box.addEventListener("click", e => { if (e.target === box) box.close(); });
    box.addEventListener("close", () => { film.pause(); film.removeAttribute("src"); film.load(); });
  }
})();
