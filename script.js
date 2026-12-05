/* Crear-Tex · comportamiento de la página (catálogo, producto y "Mi cotización") */
(function () {
  "use strict";
  const MINIMO = 6;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const waLink = (msg) => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
  const productoPorCodigo = (c) => (typeof PRODUCTOS !== "undefined" ? PRODUCTOS : []).find((p) => p.codigo === c);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ---------- Medición (Google Analytics y píxel de Meta) ----------
  function medir(ga, meta, datos) {
    try { if (typeof window.gtag === "function") window.gtag("event", ga, datos || {}); } catch (e) { /* sin analítica */ }
    try { if (meta && typeof window.fbq === "function") window.fbq("track", meta.evento, meta.datos || {}); } catch (e) { /* sin píxel */ }
  }
  // Cualquier clic a un enlace de WhatsApp (botón flotante, contacto, "Cotizar solo este producto")
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
    if (!a) return;
    const donde = a.classList.contains("js-wa-product") ? "producto" : a.classList.contains("wa-float") ? "boton_flotante" : "enlace";
    medir("contacto_whatsapp", { evento: "Contact" }, { ubicacion: donde, pagina: location.pathname });
  });

  // ---------- WhatsApp, menú y año ----------
  function wireWhatsApp(root) {
    $$(".js-wa", root).forEach((a) => {
      a.href = waLink(a.dataset.msg || "Hola Crear-Tex");
      a.target = "_blank";
      a.rel = "noopener";
    });
  }
  wireWhatsApp(document);
  $$(".js-year").forEach((el) => { el.textContent = new Date().getFullYear(); });

  const toggle = $(".nav__toggle");
  const links = $(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
    });
    links.addEventListener("click", (e) => { if (e.target.tagName === "A") links.classList.remove("is-open"); });
  }

  // ---------- Filtros del catálogo ----------
  const filtros = $(".filters");
  const grid = $("#product-grid");
  if (filtros && grid) {
    filtros.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      $$(".filter", filtros).forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });
      const cat = btn.dataset.cat;
      $$(".card", grid).forEach((card) => { card.hidden = cat !== "Todos" && card.dataset.cat !== cat; });
    });
  }

  // ---------- Carrusel de las tarjetas ----------
  $$(".card__media .slides").forEach((track) => {
    const dots = $$(".dot", track.parentNode);
    if (!dots.length) return;
    track.addEventListener("scroll", () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach((d, j) => d.classList.toggle("is-active", i === j));
    }, { passive: true });
  });
  document.addEventListener("click", (e) => {
    const media = e.target.closest(".card__media");
    if (!media) return;
    const btn = e.target.closest(".slide-btn");
    const track = $(".slides", media);
    if (btn && track) {
      const n = track.children.length;
      const dir = btn.classList.contains("slide-btn--next") ? 1 : -1;
      const i = (Math.round(track.scrollLeft / track.clientWidth) + dir + n) % n;
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
      return;
    }
    if (media.dataset.href) window.location.href = media.dataset.href;
  });

  // ---------- Galería grande (lightbox) ----------
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.hidden = true;
  lb.innerHTML =
    '<button class="lightbox__close" type="button" aria-label="Cerrar">×</button>' +
    '<button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Foto anterior">‹</button>' +
    '<img alt="">' +
    '<button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Foto siguiente">›</button>' +
    '<p class="lightbox__count"></p>';
  document.body.appendChild(lb);
  let lbFotos = [], lbIndex = 0, lbAlt = "";
  function showLb() {
    $("img", lb).src = lbFotos[lbIndex];
    $("img", lb).alt = lbAlt + " – foto " + (lbIndex + 1);
    $(".lightbox__count", lb).textContent = lbFotos.length > 1 ? (lbIndex + 1) + " / " + lbFotos.length : "";
    $$(".lightbox__nav", lb).forEach((b) => { b.hidden = lbFotos.length < 2; });
  }
  function openLightbox(fotos, i, alt) { lbFotos = fotos; lbIndex = i; lbAlt = alt || ""; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; }
  function closeLightbox() { lb.hidden = true; document.body.style.overflow = ""; }
  function stepLb(d) { lbIndex = (lbIndex + d + lbFotos.length) % lbFotos.length; showLb(); }
  lb.addEventListener("click", (e) => {
    if (e.target.closest(".lightbox__nav--next")) stepLb(1);
    else if (e.target.closest(".lightbox__nav--prev")) stepLb(-1);
    else if (e.target.tagName !== "IMG") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") stepLb(1);
    if (e.key === "ArrowLeft") stepLb(-1);
  });

  // ---------- "Mi cotización" (se guarda en este navegador) ----------
  const CLAVE = "creartex-cotizacion-v1";
  let estado = { items: [], nombre: "", ciudad: "" };
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || "null");
    if (guardado && Array.isArray(guardado.items)) estado = Object.assign(estado, guardado);
  } catch (err) { /* sin almacenamiento: la lista dura mientras la página esté abierta */ }
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (err) { /* ignorar */ }
    pintarCarrito();
  }

  const panel = $(".cart");
  const fondo = $(".cart-backdrop");
  function abrirCarrito() {
    if (!panel) return;
    panel.hidden = false; fondo.hidden = false;
    requestAnimationFrame(() => { panel.classList.add("is-open"); fondo.classList.add("is-open"); });
    document.body.style.overflow = "hidden";
    $(".cart__close", panel).focus();
  }
  function cerrarCarrito() {
    if (!panel) return;
    panel.classList.remove("is-open"); fondo.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => { panel.hidden = true; fondo.hidden = true; }, 250);
  }
  $$(".js-cart-open").forEach((b) => b.addEventListener("click", abrirCarrito));
  if (panel) {
    $(".cart__close", panel).addEventListener("click", cerrarCarrito);
    fondo.addEventListener("click", cerrarCarrito);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden && lb.hidden) cerrarCarrito(); });
  }

  const totalPrendas = () => estado.items.reduce((s, it) => s + (Number(it.cantidad) || 0), 0);

  function pintarCarrito() {
    const total = totalPrendas();
    $$(".nav__cart-count").forEach((el) => { el.textContent = total > 99 ? "99+" : total; el.hidden = !estado.items.length; });
    if (!panel) return;
    const lista = $(".cart__list", panel);
    $(".cart__empty", panel).hidden = estado.items.length > 0;
    $(".cart__foot", panel).hidden = !estado.items.length;
    lista.innerHTML = estado.items.map((it, i) =>
      '<li class="cart-item" data-i="' + i + '">' +
        (it.foto ? '<img src="' + esc(it.foto) + '" alt="" width="72" height="54">' : '<span class="cart-item__ph"></span>') +
        '<div class="cart-item__info">' +
          '<a href="' + esc(it.url || "/") + '" class="cart-item__name">' + esc(it.nombre) + '</a>' +
          '<span class="cart-item__meta">' + esc(it.codigo) + (it.color ? " · " + esc(it.color) : "") + "</span>" +
          (it.nota ? '<span class="cart-item__note">' + esc(it.nota) + "</span>" : "") +
          '<div class="qty qty--sm">' +
            '<button type="button" class="qty__btn" data-accion="menos" aria-label="Menos">−</button>' +
            '<input type="number" inputmode="numeric" min="1" value="' + it.cantidad + '" aria-label="Cantidad de ' + esc(it.nombre) + '">' +
            '<button type="button" class="qty__btn" data-accion="mas" aria-label="Más">+</button>' +
          "</div>" +
          (it.cantidad < MINIMO ? '<span class="cart-item__warn">Mínimo ' + MINIMO + " unidades por modelo</span>" : "") +
        "</div>" +
        '<button type="button" class="cart-item__remove" data-accion="quitar" aria-label="Quitar ' + esc(it.nombre) + '">×</button>' +
      "</li>"
    ).join("");
    $(".cart__total", panel).textContent = estado.items.length + (estado.items.length === 1 ? " producto · " : " productos · ") + total + (total === 1 ? " prenda" : " prendas");
    const nombre = $(".js-cart-name", panel), ciudad = $(".js-cart-city", panel);
    if (document.activeElement !== nombre) nombre.value = estado.nombre || "";
    if (document.activeElement !== ciudad) ciudad.value = estado.ciudad || "";
  }

  if (panel) {
    const lista = $(".cart__list", panel);
    lista.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-accion]");
      if (!btn) return;
      const i = +btn.closest(".cart-item").dataset.i;
      const it = estado.items[i];
      if (btn.dataset.accion === "quitar") estado.items.splice(i, 1);
      if (btn.dataset.accion === "mas") it.cantidad += 1;
      if (btn.dataset.accion === "menos") it.cantidad = Math.max(1, it.cantidad - 1);
      guardar();
    });
    lista.addEventListener("change", (e) => {
      if (e.target.tagName !== "INPUT") return;
      const i = +e.target.closest(".cart-item").dataset.i;
      estado.items[i].cantidad = Math.max(1, parseInt(e.target.value, 10) || 1);
      guardar();
    });
    $(".js-cart-name", panel).addEventListener("input", (e) => { estado.nombre = e.target.value; guardar(); });
    $(".js-cart-city", panel).addEventListener("input", (e) => { estado.ciudad = e.target.value; guardar(); });
    $(".cart__clear", panel).addEventListener("click", () => {
      if (window.confirm("¿Vaciar tu lista de cotización?")) { estado.items = []; guardar(); }
    });
    $(".js-cart-send", panel).addEventListener("click", () => {
      if (!estado.items.length) return;
      const lineas = ["Hola Crear-Tex, quiero cotizar estos productos:", ""];
      estado.items.forEach((it, i) => {
        lineas.push((i + 1) + ". " + it.codigo + " · " + it.nombre);
        if (it.color) lineas.push("   Color: " + it.color);
        lineas.push("   Cantidad: " + it.cantidad);
        if (it.nota) lineas.push("   Notas: " + it.nota);
        lineas.push("");
      });
      lineas.push("Total: " + totalPrendas() + " prendas");
      if (estado.nombre.trim()) lineas.push("Nombre / empresa: " + estado.nombre.trim());
      if (estado.ciudad.trim()) lineas.push("Ciudad de entrega: " + estado.ciudad.trim());
      lineas.push("", "Les envío mi logo por aquí.");
      medir("generate_lead", { evento: "Lead", datos: { content_ids: estado.items.map((it) => it.codigo), num_items: totalPrendas() } },
        { metodo: "whatsapp_cotizacion", productos: estado.items.length, prendas: totalPrendas() });
      window.open(waLink(lineas.join("\n")), "_blank", "noopener");
    });
  }

  const toast = $(".toast");
  let toastTimer;
  function avisar(html) {
    if (!toast) return;
    toast.innerHTML = html;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("is-open"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.classList.remove("is-open"); setTimeout(() => { toast.hidden = true; }, 250); }, 3500);
  }

  // ---------- Página de producto ----------
  const prod = $(".product[data-codigo]");
  if (prod) {
    const p = productoPorCodigo(prod.dataset.codigo) || { codigo: prod.dataset.codigo, nombre: $("h1", prod).textContent, fotos: [] };
    const fotos = (Array.isArray(p.fotos) ? p.fotos : p.foto ? [p.foto] : []).map((f) => "/" + f.replace(/^\/+/, ""));
    medir("view_item", { evento: "ViewContent", datos: { content_ids: [p.codigo], content_name: p.nombre, content_type: "product" } },
      { items: [{ item_id: p.codigo, item_name: p.nombre, item_category: p.categoria }] });
    const principal = $(".js-gallery-main", prod);
    const thumbs = $$(".thumb", prod);
    let actual = 0;
    function verFoto(i) {
      if (!principal || !fotos.length) return;
      actual = (i + fotos.length) % fotos.length;
      principal.src = fotos[actual];
      principal.alt = p.nombre + " – foto " + (actual + 1);
      thumbs.forEach((t, j) => t.classList.toggle("is-active", j === actual));
      const activo = thumbs[actual];
      if (activo) activo.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    thumbs.forEach((t) => t.addEventListener("click", () => verFoto(+t.dataset.i)));
    const prev = $(".js-gallery-prev", prod), next = $(".js-gallery-next", prod);
    if (prev) prev.addEventListener("click", () => verFoto(actual - 1));
    if (next) next.addEventListener("click", () => verFoto(actual + 1));
    if (principal) principal.addEventListener("click", () => openLightbox(fotos, actual, p.nombre));

    // Color
    let color = "";
    const nombreColor = $(".js-color-name", prod);
    const swatches = $$(".swatch", prod);
    if (swatches.length) color = swatches[0].dataset.color;
    swatches.forEach((s) => s.addEventListener("click", () => {
      swatches.forEach((x) => { x.classList.toggle("is-active", x === s); x.setAttribute("aria-pressed", x === s); });
      color = s.dataset.color;
      if (nombreColor) nombreColor.textContent = color;
      if (s.dataset.foto != null) verFoto(+s.dataset.foto);
      actualizarWa();
    }));

    // Cantidad y notas
    const qty = $(".js-qty", prod);
    const nota = $(".js-note", prod);
    const leerQty = () => Math.max(1, parseInt(qty.value, 10) || 1);
    $(".js-qty-minus", prod).addEventListener("click", () => { qty.value = Math.max(1, leerQty() - 1); actualizarWa(); });
    $(".js-qty-plus", prod).addEventListener("click", () => { qty.value = leerQty() + 1; actualizarWa(); });
    qty.addEventListener("change", () => { qty.value = leerQty(); actualizarWa(); });
    nota.addEventListener("input", actualizarWa);

    const waProducto = $(".js-wa-product", prod);
    function actualizarWa() {
      const partes = ["Hola Crear-Tex, quiero cotizar el producto " + p.codigo + " (" + p.nombre + ")."];
      if (color) partes.push("Color: " + color);
      partes.push("Cantidad: " + leerQty());
      if (nota.value.trim()) partes.push("Notas: " + nota.value.trim());
      waProducto.href = waLink(partes.join("\n"));
    }
    actualizarWa();

    $(".js-add", prod).addEventListener("click", () => {
      const item = {
        codigo: p.codigo, nombre: p.nombre, url: window.location.pathname,
        foto: fotos[actual] || fotos[0] || "", color: color, cantidad: leerQty(), nota: nota.value.trim()
      };
      const igual = estado.items.find((it) => it.codigo === item.codigo && it.color === item.color && it.nota === item.nota);
      if (igual) igual.cantidad += item.cantidad;
      else estado.items.push(item);
      guardar();
      medir("add_to_cart", { evento: "AddToCart", datos: { content_ids: [p.codigo], content_name: p.nombre, content_type: "product" } },
        { items: [{ item_id: p.codigo, item_name: p.nombre, item_variant: color || undefined, quantity: item.cantidad }] });
      avisar("<strong>Agregado:</strong> " + esc(item.cantidad + " × " + item.nombre + (color ? " (" + color + ")" : "")) +
        ' <button type="button" class="toast__btn js-cart-open-toast">Ver mi cotización</button>');
      const b = $(".js-cart-open-toast", toast);
      if (b) b.addEventListener("click", abrirCarrito);
    });
  }

  pintarCarrito();
})();
