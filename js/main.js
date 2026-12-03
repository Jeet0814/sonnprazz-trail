/* ============================================================
   SonnPrazz · shared scripts (header, cart, wishlist, toast…)
   ============================================================ */

/* 👇 TODO: replace with your business WhatsApp number.
      Format: country code + number, no "+" or spaces. Example: "919876543210" */
const WHATSAPP_NUMBER = "919999999999";

const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt = n => "₹" + Number(n).toLocaleString("en-IN");
const findP = id => (typeof PRODUCTS !== "undefined") ? PRODUCTS.find(p => p.id === id) : null;

/* ---------------- toast ---------------- */
let toastTimer;
function toast(msg){
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ---------------- storage: cart & wishlist ---------------- */
const readLS = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) || f; } catch (e) { return f; } };
const getCart = () => readLS("sp_cart", []);
const saveCart = c => localStorage.setItem("sp_cart", JSON.stringify(c));
const getWish = () => readLS("sp_wish", []);
const saveWish = w => localStorage.setItem("sp_wish", JSON.stringify(w));

function renderBadges(){
  const bagN = getCart().reduce((a, i) => a + i.qty, 0);
  const b = $("#bagCount");
  if (b){ b.textContent = bagN; b.classList.toggle("show", bagN > 0); }
  const wN = getWish().length;
  const w = $("#wishCount");
  if (w){ w.textContent = wN; w.classList.toggle("show", wN > 0); }
}

function addToCart(id, qty = 1){
  const p = findP(id);
  if (!p) return;
  const c = getCart();
  const line = c.find(i => i.id === id);
  line ? line.qty += qty : c.push({ id, qty });
  saveCart(c);
  renderBadges();
  toast(`✦ ${p.name} added to your shine bag`);
}

function toggleWish(id, btn){
  let w = getWish();
  const has = w.includes(id);
  w = has ? w.filter(x => x !== id) : [...w, id];
  saveWish(w);
  renderBadges();
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle("active", !has));
  document.dispatchEvent(new CustomEvent("sp:wish", { detail: { id, added: !has } }));
  toast(has ? "Removed from wishlist" : "✦ Saved to your wishlist");
}

/* ---------------- product card (shared markup) ---------------- */
function productCard(p){
  const off = Math.round((1 - p.price / p.mrp) * 100);
  const wished = getWish().includes(p.id);
  return `
  <article class="p-card reveal">
    <div class="p-media">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <button class="wish ${wished ? "active" : ""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">
        <svg width="17" height="17" viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.7-9.3-9.2C1.4 8 3.4 4.9 6.6 4.9c2 0 3.4 1.1 4.2 2.4h2.4c.8-1.3 2.2-2.4 4.2-2.4 3.2 0 5.2 3.1 3.9 6.4-1.8 4.5-9.3 9.2-9.3 9.2z"/></svg>
      </button>
      <a class="media-link" href="product.html?id=${p.id}" aria-label="${p.name}">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </a>
    </div>
    <div class="p-info">
      <span class="p-cat">${p.cat}</span>
      <h3 class="p-name"><a class="plain" href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="p-stars">★★★★★<small>${Number(p.rating).toFixed(1)} (${p.reviews})</small></div>
      <div class="p-price"><b>${fmt(p.price)}</b><s>${fmt(p.mrp)}</s><em>${off}% off</em></div>
      <button class="add" data-add="${p.id}">Add to bag</button>
    </div>
  </article>`;
}

/* ---------------- WhatsApp ordering ---------------- */
function waLink(msg){
  if (!WHATSAPP_NUMBER || /^9199999999\d*$/.test(WHATSAPP_NUMBER)){
    toast("✦ Tip: set your WhatsApp number in js/main.js to enable ordering");
    return null;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* ---------------- header, menu, reveal ---------------- */
const header = $("#header");
if (header){
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 8), { passive: true });
}
const menuBtn = $("#menuBtn");
if (menuBtn){
  menuBtn.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
  });
}, { threshold: .12, rootMargin: "0px 0px -30px 0px" });

function observeReveals(){ $$(".reveal:not(.in)").forEach(el => io.observe(el)); }

/* ---------------- delegated actions ---------------- */
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add){
    addToCart(add.dataset.add, parseInt(add.dataset.qty || "1", 10));
    return;
  }
  const w = e.target.closest("[data-wish]");
  if (w){
    e.preventDefault();
    toggleWish(w.dataset.wish, w);
    return;
  }
  if (e.target.closest("#nav a")){
    header && header.classList.remove("open");
    menuBtn && menuBtn.setAttribute("aria-expanded", "false");
  }
});

/* ---------------- newsletter (home) ---------------- */
const nlForm = $("#nlForm");
if (nlForm){
  nlForm.addEventListener("submit", e => {
    e.preventDefault();
    const email = $("#nlEmail").value.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      toast("✦ Welcome to the Shine Club! Check your inbox for 10% off");
      e.target.reset();
    } else {
      toast("Please enter a valid email address");
    }
  });
}

/* ---------------- floating WhatsApp button ---------------- */
(function(){
  const fab = document.createElement("a");
  fab.className = "wa-fab";
  fab.href = "#";
  fab.setAttribute("aria-label", "Chat with us on WhatsApp");
  fab.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.2-3.6-.8-3-1.2-5-4.3-5.1-4.5-.2-.2-1.3-1.7-1.3-3.3s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5l1 2.4c.1.2.1.4 0 .6l-.4.6-.6.6c-.2.2-.4.4-.2.7.2.4.9 1.6 2 2.5 1.4 1.2 2.5 1.6 2.9 1.7.4.2.6.1.8-.1l1.2-1.4c.2-.3.5-.2.7-.1l2.4 1.1c.4.2.7.3.8.5.1.1.1.7-.1 1.4z"/></svg>`;
  fab.addEventListener("click", e => {
    e.preventDefault();
    const l = waLink("Hi SonnPrazz! I love your jewellery ✦");
    if (l) window.open(l, "_blank");
  });
  document.body.appendChild(fab);
})();

/* ---------------- init ---------------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
renderBadges();
observeReveals();