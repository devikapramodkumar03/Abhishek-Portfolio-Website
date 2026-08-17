// ------------------------------------------------------------------
// Portfolio data — filenames must match files placed in /static/images
// and /static/videos exactly (including capitalization and spaces).
// ------------------------------------------------------------------
const WORKS = [
  // ---- Hair & Grooming (featured) ----
  { file: "braidscloseup.webp", title: "Braid Study — Close Up", category: "hair", featured: true },
  { file: "braids4.webp", title: "Braided Groom — Front", category: "hair", featured: true },
  { file: "braidssideview.webp", title: "Braided Groom — Side View", category: "hair", featured: true },
  { file: "braidsideview2.webp", title: "Braided Groom — Side Study 2", category: "hair", featured: true },
  { file: "braid.webp", title: "Single Braid Detail", category: "hair", featured: true },
  { file: "brownwavyhair.png", title: "Wavy Hair Groom — Brown", category: "hair", featured: true },
  { file: "brownwavyhair2.webp", title: "Wavy Hair Groom — Study 2", category: "hair", featured: true },
  { file: "brownwavyhair3.webp", title: "Wavy Hair Groom — Study 3", category: "hair", featured: true },
  { file: "Hair.png", title: "Hair Card Variations — Set 1", category: "hair", featured: true },
  { file: "Hair 2.jpg", title: "Hair Card Variations — Set 2", category: "hair", featured: true },

  // ---- Characters ----
  { file: "Alien 1.png", title: "Alien Bust — Sculpt 1", category: "character" },
  { file: "Alien 2.png", title: "Alien Bust — Sculpt 2", category: "character" },
  { file: "Alien 3.png", title: "Alien Bust — Sculpt 3", category: "character" },
  { file: "alien render view.webp", title: "Alien — Final Render", category: "character" },
  { file: "Alien Side View.png", title: "Alien — Side View", category: "character" },
  { file: "Alien viewport.png", title: "Alien — Viewport Shading", category: "character" },
  { file: "alien with helmet.webp", title: "Alien — Helmet Variant", category: "character" },
  { file: "Soldier.png", title: "Soldier — Base Sculpt", category: "character" },
  { file: "Soldier Front.png", title: "Soldier — Front View", category: "character" },
  { file: "Soldier side.png", title: "Soldier — Side View", category: "character" },
  { file: "Soldier full.png", title: "Soldier — Full Body", category: "character" },
  { file: "Soldier dress.png", title: "Soldier — Costume Pass", category: "character" },

  // ---- Environments & Props ----
  { file: "Aztec Temple.png", title: "Aztec Temple — Environment", category: "environment", video: "Aztec_Temple video.mp4" },
  { file: "Water well.png", title: "Water Well — Hard-Surface Prop", category: "environment" },
  { file: "Street Light Viewport.png", title: "Street Light — Viewport", category: "environment" },
  { file: "Street Light.png", title: "Street Light — Final Render", category: "environment" },
];

function imgSrc(file) {
  return `/static/images/${encodeURIComponent(file)}`;
}
function vidSrc(file) {
  return `/static/videos/${encodeURIComponent(file)}`;
}

function cardHTML(item) {
  const videoBadge = item.video
    ? `<button class="play-badge" data-video="${vidSrc(item.video)}" aria-label="Play video walkthrough">▶ Video walkthrough</button>`
    : "";
  return `
    <figure class="card" data-category="${item.category}">
      <div class="card-media">
        <img src="${imgSrc(item.file)}" alt="${item.title}" loading="lazy">
        ${videoBadge}
      </div>
      <figcaption>
        <span class="card-title">${item.title}</span>
        <span class="card-tag">${item.category}</span>
      </figcaption>
    </figure>`;
}

function render() {
  const hairGrid = document.getElementById("hairGrid");
  const fullGrid = document.getElementById("fullGrid");
  if (hairGrid) {
    hairGrid.innerHTML = WORKS.filter(w => w.featured).map(cardHTML).join("");
  }
  if (fullGrid) {
    fullGrid.innerHTML = WORKS.map(cardHTML).join("");
  }
}

function setupFilters() {
  const bar = document.getElementById("filterBar");
  const grid = document.getElementById("fullGrid");
  if (!bar || !grid) return;
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    bar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const filter = btn.dataset.filter;
    grid.querySelectorAll(".card").forEach(card => {
      const match = filter === "all" || card.dataset.category === filter;
      card.style.display = match ? "" : "none";
    });
  });
}

function setupVideoPlayback() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".play-badge");
    if (!btn) return;
    const media = btn.closest(".card-media");
    const src = btn.dataset.video;
    media.innerHTML = `
      <video controls autoplay playsinline>
        <source src="${src}" type="video/mp4">
        Your browser does not support embedded video.
      </video>`;
  });
}

function setupNavToggle() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

function setupHeaderShadow() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  });
}

function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

function setupScrollReveal() {
  const targets = document.querySelectorAll(".card, .achieve-card, .exp-card");
  if (!("IntersectionObserver" in window) || !targets.length) {
    targets.forEach(t => t.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  targets.forEach(t => io.observe(t));
}

render();
setupFilters();
setupVideoPlayback();
setupNavToggle();
setupHeaderShadow();
setYear();
setupScrollReveal();
