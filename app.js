/* ============ CONFIG ============ */
// Images hébergées sur le CDN Shopify actuel (à rapatrier dans /images avant de fermer Shopify).
const IMG_BASE = "https://cdn.shopify.com/s/files/1/0954/3617/7756/files/";

// Liens de paiement Stripe (Payment Links), un par variante.
// Colle ici les 3 URLs https://buy.stripe.com/... une fois créées.
const CHECKOUT = {
  decouverte: "",
  essentiel: "",
  confort: ""
};
/* ================================ */

// Images
document.querySelectorAll("img[data-img]").forEach(img => {
  img.src = IMG_BASE + img.dataset.img;
});

// Marquee (bande de confiance)
(() => {
  const items = ["+58 études", "Certifié CE", "Garantie 30j", "1000+ clients"];
  const block = () => '<div class="trust-content">' + items.map(t =>
    '<div class="trust-item"><span class="trust-icon">✓</span>' + t + '</div><span class="trust-divider"></span>').join("") + "</div>";
  const m = document.getElementById("marquee"); if (m) m.innerHTML = block().repeat(4);
})();

// Avis clients en cartes photo
(() => {
  const ugc = [
    ["FR", "François R.", "Masque_yeux-secs-secheresse-oculaire-10_40_43-2.webp"],
    ["SL", "Sarah L.", "Image_thz2jvthz2jvthz2-2_11zon.webp"],
    ["LD", "Leila D.", "Masque_auto_chauffant_pour_yeux_secs_et_irrit_s_Calmiris_Bruxelles.webp"],
    ["JM", "Julie M.", "Compresse_chaude_yeux_masque_chauffant_yeux_fatigue_visuelle_yeux_secs_et_rouges.webp"],
    ["TR", "Thomas R.", "Masque_yeux_chauffant.webp"],
    ["LC", "Laura C.", "Cliente_Masque_auto_chauffant_pour_yeux_secs_et_irrit_s_Calmiris_Paris.webp"]
  ];
  const u = document.getElementById("ugc"); if (!u) return;
  u.innerHTML = ugc.map(([i, n, f]) =>
    '<div class="ugc-card"><img loading="lazy" alt="Avis de ' + n + '" src="' + IMG_BASE + f + '">' +
    '<div class="ugc-card-overlay"></div><div class="ugc-card-info">' +
    '<div class="ugc-stars">' + '<span class="ugc-star">★</span>'.repeat(5) + '</div>' +
    '<div class="ugc-user"><div class="ugc-avatar">' + i + '</div><span class="ugc-name">' + n +
    '</span><span class="ugc-badge">Vérifié</span></div></div></div>').join("");
})();

// FAQ
document.querySelectorAll(".faq-question").forEach(q => {
  q.addEventListener("click", () => q.parentElement.classList.toggle("active"));
});

// Boutons "Commander"
const toast = document.getElementById("toast");
function say(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}
document.querySelectorAll("[data-pack]").forEach(b => {
  b.addEventListener("click", () => {
    const url = CHECKOUT[b.dataset.pack];
    if (url) window.location.href = url;
    else say("Le paiement sera bientôt disponible.");
  });
});

// Page produit : galerie, choix du pack, quantité
(() => {
  const buy = document.getElementById("buyBtn");
  if (!buy) return;
  const fmt = n => n.toFixed(2).replace(".", ",");
  const qty = document.getElementById("qty");
  const packs = document.querySelectorAll('input[name="pack"]');
  const refresh = () => {
    const p = document.querySelector('input[name="pack"]:checked');
    packs.forEach(r => r.closest(".pack").classList.toggle("sel", r.checked));
    buy.textContent = "Commander · €" + fmt(parseFloat(p.dataset.price) * parseInt(qty.value, 10));
  };
  packs.forEach(r => r.addEventListener("change", refresh));
  document.getElementById("qMinus").onclick = () => { qty.value = Math.max(1, +qty.value - 1); refresh(); };
  document.getElementById("qPlus").onclick = () => { qty.value = Math.min(10, +qty.value + 1); refresh(); };
  buy.addEventListener("click", () => {
    const k = document.querySelector('input[name="pack"]:checked').value;
    const url = CHECKOUT[k];
    if (url) window.location.href = url;
    else say("Le paiement sera bientôt disponible.");
  });
  document.querySelectorAll(".thumb").forEach(t => t.addEventListener("click", () => {
    document.getElementById("mainImg").src = t.dataset.src;
    document.querySelectorAll(".thumb").forEach(x => x.classList.toggle("on", x === t));
  }));
  refresh();
})();

// Avis : défilement automatique (pause au survol / au toucher) + flèches
(() => {
  const tracks = document.querySelectorAll("#ugc, .rv-track[data-auto]");
  tracks.forEach(t => {
    const c = t.closest(".carousel-container");
    if (!c) return;
    let paused = false, dir = 1;
    ["mouseenter", "touchstart", "focusin"].forEach(e => c.addEventListener(e, () => paused = true, { passive: true }));
    ["mouseleave", "touchend", "focusout"].forEach(e => c.addEventListener(e, () => setTimeout(() => paused = false, 1500), { passive: true }));
    setInterval(() => {
      if (paused || document.hidden) return;
      const max = c.scrollWidth - c.clientWidth;
      if (max <= 0) return;
      c.style.scrollSnapType = "none";
      c.scrollLeft += dir * 0.9;
      if (c.scrollLeft >= max - 1) dir = -1;
      if (c.scrollLeft <= 0) dir = 1;
    }, 16);
  });
  document.querySelectorAll(".ugc-nav-btn").forEach(b => b.addEventListener("click", () => {
    const c = b.closest("section").querySelector(".carousel-container");
    c.scrollBy({ left: b.dataset.dir * 420, behavior: "smooth" });
  }));
})();

// Barre collante page produit
(() => {
  const bar = document.getElementById("stickyBar");
  if (!bar) return;
  const buy = document.querySelector(".buybox");
  const on = () => bar.classList.toggle("visible", buy && buy.getBoundingClientRect().bottom < 0);
  addEventListener("scroll", on, { passive: true }); on();
})();
