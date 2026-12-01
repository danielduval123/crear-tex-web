// Enlaces de WhatsApp con mensaje prellenado
function waLink(msg) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
}
function wireWhatsApp(root) {
  root.querySelectorAll(".js-wa").forEach(function (a) {
    a.href = waLink(a.dataset.msg || "Hola Crear-Tex");
    a.target = "_blank";
    a.rel = "noopener";
  });
}

// Ilustraciones simples de prendas (se usan cuando no hay foto)
const ICONOS = {
  polo: '<path d="M38 18 22 26 12 46l14 7 5-9v50h58V44l5 9 14-7-10-20-16-8c-2 7-8 12-16 12S40 25 38 18Z"/><path d="M52 30v14M60 30v10" class="d"/>',
  camisa: '<path d="M40 16 22 24 12 48l13 6 6-12v52h58V42l6 12 13-6-10-24-18-8-12 10-8-10Z"/><path d="M60 26v68M52 18l8 8 8-8" class="d"/><circle cx="60" cy="44" r="1.8" class="f"/><circle cx="60" cy="58" r="1.8" class="f"/><circle cx="60" cy="72" r="1.8" class="f"/>',
  chaleco: '<path d="M42 16c0 12 8 22 18 22s18-10 18-22l10 6 2 72H30l2-72 10-6Z"/><path d="M60 38v56M38 64h14M68 64h14" class="d"/>',
  casaca: '<path d="M42 14 22 22 10 92h16l6-40v42h56V52l6 40h16L98 22l-20-8c-2 6-9 10-18 10s-16-4-18-10Z"/><path d="M60 24v70M44 60h8M68 60h8" class="d"/>',
  gorra: '<path d="M22 70c0-22 17-38 38-38s38 16 38 38Z"/><path d="M22 70c-6 0-12 4-12 9h62c0-5-4-9-10-9" /><path d="M60 32v38M60 32c-8 8-12 22-12 38" class="d"/>',
  bolsa: '<path d="M26 40h68l-4 56H30Z"/><path d="M44 40c0-14 6-22 16-22s16 8 16 22" class="d"/>',
  mandil: '<path d="M44 18h32v18l20 6-6 54H30l-6-54 20-6Z"/><path d="M44 18c-8 0-14-4-16-8M76 18c8 0 14-4 16-8M44 62h32v16H44z" class="d"/>'
};
function iconSvg(name) {
  return '<svg viewBox="0 0 120 110" class="card__icon" aria-hidden="true">' + (ICONOS[name] || ICONOS.polo) + "</svg>";
}

function cardHtml(p) {
  const media = p.foto
    ? '<img src="' + p.foto + '" alt="' + p.nombre + '" loading="lazy">'
    : iconSvg(p.icono);
  const msg = "Hola Crear-Tex, quiero cotizar el producto " + p.codigo + " (" + p.nombre + ").";
  return (
    '<article class="card' + (p.navidad ? " card--xmas" : "") + '">' +
      '<div class="card__media">' + media + '<span class="pill pill--code">' + p.codigo + "</span></div>" +
      '<div class="card__body">' +
        '<span class="card__cat">' + p.categoria + "</span>" +
        "<h3>" + p.nombre + "</h3>" +
        "<p>" + p.detalle + "</p>" +
        '<a class="btn btn--wa btn--block js-wa" data-msg="' + msg.replace(/"/g, "&quot;") + '" href="#">Cotizar por WhatsApp</a>' +
      "</div>" +
    "</article>"
  );
}

function renderProducts(cat) {
  const grid = document.getElementById("product-grid");
  const list = cat === "Todos" ? PRODUCTOS : PRODUCTOS.filter(function (p) { return p.categoria === cat; });
  grid.innerHTML = list.map(cardHtml).join("");
  wireWhatsApp(grid);
}

function renderFilters() {
  const box = document.querySelector(".filters");
  box.innerHTML = CATEGORIAS.map(function (c, i) {
    return '<button role="tab" class="filter' + (i === 0 ? " is-active" : "") + '" aria-selected="' + (i === 0) + '" data-cat="' + c + '">' + c + "</button>";
  }).join("");
  box.addEventListener("click", function (e) {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    box.querySelectorAll(".filter").forEach(function (b) {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", b === btn);
    });
    renderProducts(btn.dataset.cat);
  });
}

// Menú móvil
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", function () {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", function (e) {
  if (e.target.tagName === "A") links.classList.remove("is-open");
});

document.getElementById("year").textContent = new Date().getFullYear();
renderFilters();
renderProducts("Todos");
wireWhatsApp(document);
