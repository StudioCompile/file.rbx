(() => {
// Edit this list to add, rename or remove pages. The menu and home cards update themselves.
const PAGES = {
  "File.rbx Tools": [["video","Video"],["midi","Midi"],["steganography","Steganography"],["large-image-string","Large Image String"],["10px-image-string","10px Image String"]],
  "Other": [["audio-speedup","Audio Speedup"],["decimal-encoder","Decimal Encoder"],["voxelis-editor","Voxelis Editor"],["mp3-string","MP3 > String"]]
};
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const here = location.pathname.split("/").pop().replace(".html","") || "index";
const link = ([file, name], cls="") => `<a class="${cls} ${file===here?"active":""}" href="${file}.html">${esc(name)}</a>`;

document.body.insertAdjacentHTML("afterbegin", `<header class="site-header"><div class="bar">
  <a class="logo" href="index.html">file<span>.rbx</span></a>
  <nav class="nav">${link(["index","Home"])}${Object.entries(PAGES).map(([group, items]) =>
    `<details name="menu"><summary>${group} ▾</summary><div class="menu">${items.map(i => link(i)).join("")}</div></details>`).join("")}
  </nav></div></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer>file.rbx · A catweb website</footer>`);

const cards = document.getElementById("cards");
if (cards) cards.innerHTML = Object.entries(PAGES).map(([group, items]) =>
  `<h2>${group}</h2><div class="grid">${items.map(i => link(i, "card")).join("")}</div>`).join("");

// Copy button for any tool: <button data-copy="output">Copy</button>
document.addEventListener("click", async e => {
  const id = e.target.dataset?.copy;
  if (!id) return;
  const el = document.getElementById(id);
  await navigator.clipboard.writeText(el.value ?? el.textContent);
  const old = e.target.textContent;
  e.target.textContent = "Copied";
  setTimeout(() => e.target.textContent = old, 1200);
});

// Close an open menu when clicking elsewhere
document.addEventListener("click", e => document.querySelectorAll(".nav details[open]").forEach(d => { if (!d.contains(e.target)) d.open = false; }));
})();
