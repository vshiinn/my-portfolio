document.getElementById("year").textContent = new Date().getFullYear();

const roles = ["Web Developer", "UI Designer", "Problem Solver"];
const el = document.getElementById("typed");

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let role = 0, i = 0, deleting = false;
  (function tick() {
    const word = roles[role];
    el.textContent = word.slice(0, i);
    let delay = deleting ? 45 : 90;
    if (!deleting && i === word.length) { deleting = true; delay = 1400; }
    else if (deleting && i === 0) { deleting = false; role = (role + 1) % roles.length; delay = 300; }
    else i += deleting ? -1 : 1;
    setTimeout(tick, delay);
  })();
}

const lan = document.getElementById("lanyard");
const pivot = document.getElementById("pivot");

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let a = 0.5, w = 0, dragging = false, prevT = 0, last = 0;
  const MAX = 0.9;

  pivot.addEventListener("pointerdown", (e) => {
    dragging = true; prevT = performance.now();
    pivot.setPointerCapture(e.pointerId);
  });
  pivot.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const r = lan.getBoundingClientRect();
    const t = Math.max(-MAX, Math.min(MAX, Math.atan2(r.left + r.width / 2 - e.clientX, e.clientY - r.top)));
    const now = performance.now(), dt = Math.max(1, now - prevT) / 1000;
    w = Math.max(-8, Math.min(8, ((t - a) / dt) * 0.5 + w * 0.5));
    a = t; prevT = now;
  });
  ["pointerup", "pointercancel"].forEach((n) => pivot.addEventListener(n, () => { dragging = false; }));

  (function frame(t) {
    const dt = Math.min(0.032, (t - (last || t)) / 1000);
    last = t;
    if (!dragging) {
      w += (-Math.sin(a) * 30 - w * 1.0 + 0.6 * Math.sin(t / 1400)) * dt; // gravity, damping, tiny idle sway
      a += w * dt;
    }
    pivot.style.transform = "rotate(" + a + "rad)";
    requestAnimationFrame(frame);
  })(performance.now());
}
