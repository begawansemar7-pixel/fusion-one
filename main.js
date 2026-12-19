// Fusion One landing page
const LINKS = {
  repo: "https://github.com/begawansemar7-pixel/fusion-one",
  docs: "https://github.com/begawansemar7-pixel/fusion-one#readme",
  releases: "https://github.com/begawansemar7-pixel/fusion-one/releases",
  issues: "https://github.com/begawansemar7-pixel/fusion-one/issues",
};

document.querySelectorAll("[data-link]").forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) a.href = url;
});
document.querySelectorAll("[data-link-text]").forEach((el) => {
  el.textContent = LINKS[el.dataset.linkText] || "";
});

/* ---------- menu on narrow screens ---------- */
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");
function setMenu(open) {
  navToggle.setAttribute("aria-expanded", String(open));
  navLinks.classList.toggle("is-open", open);
}
navToggle.addEventListener("click", () => setMenu(navToggle.getAttribute("aria-expanded") !== "true"));
navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinks.classList.contains("is-open")) { setMenu(false); navToggle.focus(); }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".site-nav")) setMenu(false);
});
window.matchMedia("(min-width: 981px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

/* ---------- signal board ---------- */
const STATIONS = 7;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const tracksEl = document.getElementById("tracks");
const rows = [
  { id: "1", pos: 5 },
  { id: "2", pos: 2 },
  { id: "3", pos: 0 },
  { id: "N", pos: -3 },
].map((r) => {
  const row = document.createElement("div");
  row.className = "track-row";
  row.innerHTML = `<span class="track-label"><span class="tl-long">Requirement ${r.id}</span><span class="tl-short" aria-hidden="true">R${r.id}</span></span><div class="track-line"><span class="track-fill"></span>${'<span class="gate"></span>'.repeat(STATIONS)}</div>`;
  tracksEl.appendChild(row);
  return { ...r, fill: row.querySelector(".track-fill"), gates: [...row.querySelectorAll(".gate")] };
});

function render(row) {
  row.gates.forEach((g, i) => {
    g.classList.toggle("is-done", i < row.pos);
    g.classList.toggle("is-active", i === row.pos);
  });
  const p = Math.max(0, Math.min(row.pos, STATIONS - 1));
  row.fill.style.setProperty("--progress", row.pos < 0 ? "0%" : `${((p + 0.5) / STATIONS) * 100}%`);
}

function tick() {
  rows.forEach((row) => {
    row.pos += 1;
    // finished rows rest a few beats on all-green, then a new requirement enters
    if (row.pos > STATIONS + 2) row.pos = -2;
    render(row);
  });
}

rows.forEach(render);

let timer = null;
const toggle = document.getElementById("board-toggle");
function play() { timer = setInterval(tick, 1100); toggle.textContent = "Pause"; toggle.setAttribute("aria-pressed", "false"); }
function pause() { clearInterval(timer); timer = null; toggle.textContent = "Play"; toggle.setAttribute("aria-pressed", "true"); }
toggle.addEventListener("click", () => (timer ? pause() : play()));
if (reduceMotion) pause(); else play();
document.addEventListener("visibilitychange", () => {
  if (document.hidden && timer) { clearInterval(timer); timer = "hidden"; }
  else if (!document.hidden && timer === "hidden") play();
});

/* ---------- architecture picker ---------- */
const CAPTIONS = {
  board: "You open a work item on the board. The platform routes it to the agent team, executors build and test in your repository, and progress, blockers and approval requests show up on the same work item.",
  chat: "You message the Fusion One bot in your team chat. The request becomes a work item, the agent team picks it up, and status updates and approval requests come back to the same thread.",
  agent: "You ask from your own agent client over MCP. The platform turns the request into a work item for the agent team, and results stream back into your client as they finish.",
};
const arch = document.getElementById("arch");
const caption = document.getElementById("arch-caption");
const radios = [...document.querySelectorAll(".entry-picker [role=radio]")];

function selectEntry(entry) {
  arch.dataset.active = entry;
  radios.forEach((b) => {
    const on = b.dataset.entry === entry;
    b.setAttribute("aria-checked", String(on));
    b.tabIndex = on ? 0 : -1;
  });
  arch.querySelectorAll("li[data-on]").forEach((li) => {
    li.classList.toggle("is-on", li.dataset.on.split(" ").includes(entry));
  });
  caption.textContent = CAPTIONS[entry];
}
radios.forEach((b, i) => {
  b.addEventListener("click", () => selectEntry(b.dataset.entry));
  b.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = radios[(i + d + radios.length) % radios.length];
    selectEntry(next.dataset.entry);
    next.focus();
  });
});
selectEntry("board");

/* ---------- copy buttons ---------- */
document.querySelectorAll(".copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.parentElement.querySelector("code").textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied";
    } catch {
      btn.textContent = "Select and copy";
    }
    setTimeout(() => (btn.textContent = "Copy"), 1800);
  });
});
