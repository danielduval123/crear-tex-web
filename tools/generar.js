#!/usr/bin/env node
/*
  GENERADOR DE PÁGINAS DE CREAR-TEX
  ---------------------------------
  Uso (desde la carpeta del proyecto):   node tools/generar.js

  Lee productos.js y escribe:
  - index.html  -> tarjetas del catálogo, filtros, logos de clientes y datos SEO
  - productos/<codigo-nombre>/index.html  -> una página por producto
  - 404.html, sitemap.xml y robots.txt
*/
const fs = require("fs");
const path = require("path");

const RAIZ = path.join(__dirname, "..");
const { SITIO, WHATSAPP, CATEGORIAS, PRODUCTOS, CLIENTES } = require(path.join(RAIZ, "productos.js"));

const MINIMO = 6;
const OG_IMAGEN = "/assets/og-crear-tex.jpg";
const hoy = new Date().toISOString().slice(0, 10);

// ---------- utilidades ----------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slugify = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const slug = (p) => slugify(p.codigo + "-" + p.nombre);
const urlProducto = (p) => "/productos/" + slug(p) + "/";
const abs = (ruta) => "/" + String(ruta).replace(/^\/+/, "");
const fotosDe = (p) => (Array.isArray(p.fotos) ? p.fotos : p.foto ? [p.foto] : []).filter(Boolean);
const waLink = (msg) => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
const jsonLd = (obj) => '<script type="application/ld+json">' + JSON.stringify(obj).replace(/</g, "\\u003c") + "</script>";

function reemplazar(html, marca, contenido) {
  const re = new RegExp("(<!-- " + marca + ":INICIO[^>]*-->)[\\s\\S]*?(<!-- " + marca + ":FIN -->)");
  if (!re.test(html)) throw new Error("No encontré la marca " + marca + " en index.html");
  return html.replace(re, (_, a, b) => a + "\n" + contenido + "\n" + b);
}
function extraer(html, marca) {
  const m = html.match(new RegExp("<!-- " + marca + ":INICIO[^>]*-->([\\s\\S]*?)<!-- " + marca + ":FIN -->"));
  if (!m) throw new Error("No encontré la marca " + marca + " en index.html");
  return m[1].trim();
}

// Dibujos de prenda para productos sin foto
const ICONOS = {
  polo: '<path d="M38 18 22 26 12 46l14 7 5-9v50h58V44l5 9 14-7-10-20-16-8c-2 7-8 12-16 12S40 25 38 18Z"/>',
  camisa: '<path d="M40 16 22 24 12 48l13 6 6-12v52h58V42l6 12 13-6-10-24-18-8-12 10-8-10Z"/>',
  chaleco: '<path d="M42 16c0 12 8 22 18 22s18-10 18-22l10 6 2 72H30l2-72 10-6Z"/>',
  casaca: '<path d="M42 14 22 22 10 92h16l6-40v42h56V52l6 40h16L98 22l-20-8c-2 6-9 10-18 10s-16-4-18-10Z"/>',
  gorra: '<path d="M22 70c0-22 17-38 38-38s38 16 38 38Z"/><path d="M22 70c-6 0-12 4-12 9h62c0-5-4-9-10-9"/>',
  bolsa: '<path d="M26 40h68l-4 56H30Z"/>',
  mandil: '<path d="M44 18h32v18l20 6-6 54H30l-6-54 20-6Z"/>'
};
const icono = (p) => '<svg viewBox="0 0 120 110" class="card__icon" aria-hidden="true">' + (ICONOS[p.icono] || ICONOS.polo) + "</svg>";

function swatchStyle(c) {
  return "--c1:" + c.hex + ";--c2:" + (c.hex2 || c.hex);
}

// ---------- tarjeta del catálogo ----------
function tarjeta(p) {
  const fotos = fotosDe(p);
  const url = urlProducto(p);
  let media;
  if (!fotos.length) media = icono(p);
  else {
    media = '<div class="slides">' + fotos.map((f, i) =>
      '<img src="' + esc(abs(f)) + '" alt="' + esc(p.nombre + " personalizado – foto " + (i + 1)) + '" width="1200" height="900" loading="lazy" data-i="' + i + '">'
    ).join("") + "</div>";
    if (fotos.length > 1) {
      media += '<button class="slide-btn slide-btn--prev" type="button" aria-label="Foto anterior">‹</button>' +
        '<button class="slide-btn slide-btn--next" type="button" aria-label="Foto siguiente">›</button>' +
        '<div class="dots">' + fotos.map((_, i) => '<span class="dot' + (i ? "" : " is-active") + '"></span>').join("") + "</div>";
    }
  }
  const colores = p.colores || [];
  const muestra = colores.slice(0, 6).map((c) => '<span class="swatch-mini" style="' + swatchStyle(c) + '" title="' + esc(c.nombre) + '"></span>').join("") +
    (colores.length > 6 ? '<span class="swatch-more">+' + (colores.length - 6) + "</span>" : "");
  return (
    '<article class="card" data-cat="' + esc(p.categoria) + '">' +
      '<div class="card__media" data-href="' + url + '">' + media + '<span class="pill pill--code">' + esc(p.codigo) + "</span></div>" +
      '<div class="card__body">' +
        '<span class="card__cat">' + esc(p.categoria) + "</span>" +
        '<h3><a class="card__title" href="' + url + '">' + esc(p.nombre) + "</a></h3>" +
        "<p>" + esc(p.detalle) + "</p>" +
        (muestra ? '<div class="card__swatches" aria-label="' + colores.length + ' colores disponibles">' + muestra + "</div>" : "") +
        '<a class="btn btn--accent btn--block" href="' + url + '">Ver colores y cotizar</a>' +
      "</div>" +
    "</article>"
  );
}

// ---------- página principal ----------
function seoInicio() {
  const titulo = "Uniformes bordados y estampados para empresas | Crear-Tex Perú";
  const desc = "Polos, camisas, casacas, chalecos y gorras con el logo de tu empresa. Bordado y estampado desde 6 unidades, entrega en máximo 4 días y envíos a todo el Perú.";
  const negocio = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": SITIO + "/#negocio",
        name: "Crear-Tex",
        legalName: "Inversiones y Confecciones Echevarria SAC",
        slogan: "Fabricación personalizada",
        description: desc,
        url: SITIO + "/",
        logo: SITIO + "/assets/logo-completo.png",
        image: SITIO + OG_IMAGEN,
        telephone: "+51980852515",
        areaServed: { "@type": "Country", name: "Perú" },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00", closes: "23:59"
        },
        sameAs: ["https://www.instagram.com/creartexperu/"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Uniformes y prendas personalizadas",
          itemListElement: PRODUCTOS.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: p.nombre, url: SITIO + urlProducto(p) } }))
        }
      },
      { "@type": "WebSite", "@id": SITIO + "/#web", url: SITIO + "/", name: "Crear-Tex", inLanguage: "es-PE", publisher: { "@id": SITIO + "/#negocio" } }
    ]
  };
  return metas({ titulo, desc, url: SITIO + "/", imagen: SITIO + OG_IMAGEN, tipo: "website" }) + "\n  " + jsonLd(negocio);
}

function metas({ titulo, desc, url, imagen, tipo }) {
  return [
    "<title>" + esc(titulo) + "</title>",
    '<meta name="description" content="' + esc(desc) + '">',
    '<link rel="canonical" href="' + esc(url) + '">',
    '<meta property="og:type" content="' + tipo + '">',
    '<meta property="og:site_name" content="Crear-Tex">',
    '<meta property="og:locale" content="es_PE">',
    '<meta property="og:title" content="' + esc(titulo) + '">',
    '<meta property="og:description" content="' + esc(desc) + '">',
    '<meta property="og:url" content="' + esc(url) + '">',
    '<meta property="og:image" content="' + esc(imagen) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="theme-color" content="#081C3E">'
  ].join("\n  ");
}

// ---------- página de producto ----------
function paginaProducto(p, cabecera, pie) {
  const fotos = fotosDe(p);
  const url = SITIO + urlProducto(p);
  const colores = p.colores || [];
  const tecnicas = (p.tecnicas || ["Bordado", "Estampado"]);
  const titulo = p.nombre + " con el logo de tu empresa | Crear-Tex";
  const desc = p.detalle + " " + tecnicas.join(" o ") + " desde " + MINIMO + " unidades, entrega en máximo 4 días y envíos a todo el Perú.";
  const imagen = fotos.length ? SITIO + abs(fotos[0]) : SITIO + OG_IMAGEN;
  const relacionados = PRODUCTOS.filter((x) => x !== p && x.categoria === p.categoria)
    .concat(PRODUCTOS.filter((x) => x !== p && x.categoria !== p.categoria)).slice(0, 4);

  const datos = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: p.nombre,
        sku: p.codigo,
        category: p.categoria,
        description: p.descripcion || p.detalle,
        image: fotos.map((f) => SITIO + abs(f)),
        brand: { "@type": "Brand", name: "Crear-Tex" },
        color: colores.map((c) => c.nombre).join(", "),
        url
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITIO + "/" },
          { "@type": "ListItem", position: 2, name: "Productos", item: SITIO + "/#productos" },
          { "@type": "ListItem", position: 3, name: p.nombre, item: url }
        ]
      }
    ]
  };

  const galeria = fotos.length
    ? '<div class="gallery__main">' +
        '<img class="js-gallery-main" src="' + esc(abs(fotos[0])) + '" alt="' + esc(p.nombre + " – foto 1") + '" width="1200" height="900" data-i="0">' +
        '<span class="pill pill--code">' + esc(p.codigo) + "</span>" +
        (fotos.length > 1 ? '<button class="slide-btn slide-btn--prev js-gallery-prev" type="button" aria-label="Foto anterior">‹</button><button class="slide-btn slide-btn--next js-gallery-next" type="button" aria-label="Foto siguiente">›</button>' : "") +
      "</div>" +
      (fotos.length > 1 ? '<div class="gallery__thumbs">' + fotos.map((f, i) =>
        '<button type="button" class="thumb' + (i ? "" : " is-active") + '" data-i="' + i + '" aria-label="Ver foto ' + (i + 1) + '"><img src="' + esc(abs(f)) + '" alt="" width="1200" height="900" loading="lazy"></button>'
      ).join("") + "</div>" : "")
    : '<div class="gallery__main gallery__main--icon">' + icono(p) + '<span class="pill pill--code">' + esc(p.codigo) + "</span></div>";

  const swatches = colores.map((c, i) =>
    '<button type="button" class="swatch' + (i ? "" : " is-active") + '" style="' + swatchStyle(c) + '" data-color="' + esc(c.nombre) + '"' +
    (c.foto != null ? ' data-foto="' + c.foto + '"' : "") + ' aria-pressed="' + (i ? "false" : "true") + '" title="' + esc(c.nombre) + '"><span class="sr">' + esc(c.nombre) + "</span></button>"
  ).join("");

  const main =
`<main class="product" data-codigo="${esc(p.codigo)}">
  <div class="wrap">
    <nav class="crumbs" aria-label="Ruta"><a href="/">Inicio</a><span>›</span><a href="/#productos">Productos</a><span>›</span><span aria-current="page">${esc(p.nombre)}</span></nav>
    <div class="product__grid">
      <div class="gallery">${galeria}</div>
      <div class="product__info">
        <span class="card__cat">${esc(p.categoria)} · Código ${esc(p.codigo)}</span>
        <h1>${esc(p.nombre)}</h1>
        <p class="product__lead">${esc(p.descripcion || p.detalle)}</p>
        ${colores.length ? `<div class="opt">
          <p class="opt__label">Color: <strong class="js-color-name">${esc(colores[0].nombre)}</strong></p>
          <div class="swatches" role="group" aria-label="Colores disponibles">${swatches}</div>
          <p class="opt__hint">Los colores pueden variar ligeramente según la tela y la tinta. ¿Buscas otro color? Pregúntanos.</p>
        </div>` : ""}
        <div class="opt">
          <label class="opt__label" for="cantidad">Cantidad</label>
          <div class="qty">
            <button type="button" class="qty__btn js-qty-minus" aria-label="Menos">−</button>
            <input id="cantidad" class="js-qty" type="number" inputmode="numeric" min="1" step="1" value="${MINIMO}">
            <button type="button" class="qty__btn js-qty-plus" aria-label="Más">+</button>
          </div>
          <p class="opt__hint">Pedido mínimo: ${MINIMO} unidades por modelo.</p>
        </div>
        <label class="field"><span>Notas (opcional)</span><textarea class="js-note" rows="2" placeholder="Ej.: 3 S, 2 M, 1 L · logo bordado en el pecho"></textarea></label>
        <div class="product__actions">
          <button type="button" class="btn btn--accent btn--block js-add">Agregar a mi cotización</button>
          <a class="btn btn--wa btn--block js-wa-product" href="${esc(waLink("Hola Crear-Tex, quiero cotizar el producto " + p.codigo + " (" + p.nombre + ")."))}" target="_blank" rel="noopener">Cotizar solo este producto por WhatsApp</a>
        </div>
        <ul class="product__facts">
          <li>Desde ${MINIMO} unidades</li>
          <li>Entrega en máximo 4 días</li>
          <li>Envíos a todo el Perú</li>
          <li>Ves cómo queda antes de pagar</li>
        </ul>
      </div>
    </div>

    <div class="product__details">
      <section>
        <h2>Características</h2>
        <ul class="checklist">${(p.caracteristicas || []).map((c) => "<li>" + esc(c) + "</li>").join("")}</ul>
      </section>
      <section>
        <h2>Personalización y tallas</h2>
        <dl class="specs">
          <dt>Técnica</dt><dd>${esc(tecnicas.join(" o "))} del logo de tu empresa</dd>
          <dt>Tallas</dt><dd>${esc(p.tallas || "A consultar")}</dd>
          <dt>Colores</dt><dd>${colores.length ? esc(colores.map((c) => c.nombre).join(", ")) : "A consultar"}</dd>
          <dt>Pedido mínimo</dt><dd>${MINIMO} unidades por modelo</dd>
        </dl>
      </section>
    </div>
  </div>

  <section class="section section--light related">
    <div class="wrap">
      <h2>También te puede interesar</h2>
      <div class="grid">${relacionados.map(tarjeta).join("")}</div>
    </div>
  </section>
</main>`;

  return pagina({ cabeza: metas({ titulo, desc, url, imagen, tipo: "product" }) + "\n  " + jsonLd(datos), cabecera, main, pie });
}

// Medición: Google Analytics 4 y píxel de Meta (sin Tag Manager).
const GA4_ID = "G-MJZ0P5Z0H3";
const META_PIXEL_ID = "1619170212868558";
const ETIQUETA_GOOGLE = `<!-- Google Analytics 4 -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA4_ID}');
  </script>
  <!-- Píxel de Meta -->
  <script>
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${META_PIXEL_ID}');
    fbq('track', 'PageView');
  </script>`;

function pagina({ cabeza, cabecera, main, pie }) {
  return `<!doctype html>
<html lang="es">
<head>
  ${ETIQUETA_GOOGLE}
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Página generada por tools/generar.js desde productos.js. No editar a mano. -->
  ${cabeza}
  <link rel="icon" href="/assets/monograma.png">
  <link rel="apple-touch-icon" href="/assets/monograma.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;600;700;800;900&family=Red+Hat+Mono:wght@500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>

${cabecera}

${main}

${pie}

<script src="/productos.js"></script>
<script src="/script.js"></script>
</body>
</html>
`;
}

// ---------- ejecutar ----------
const rutaIndex = path.join(RAIZ, "index.html");
let index = fs.readFileSync(rutaIndex, "utf8");
const cabecera = extraer(index, "CABECERA");
const pie = extraer(index, "PIE");

// Revisiones básicas
const codigos = new Set();
for (const p of PRODUCTOS) {
  if (codigos.has(p.codigo)) throw new Error("Código repetido: " + p.codigo);
  codigos.add(p.codigo);
  if (!CATEGORIAS.includes(p.categoria)) throw new Error(p.codigo + ": la categoría '" + p.categoria + "' no está en CATEGORIAS");
  for (const f of fotosDe(p)) if (!fs.existsSync(path.join(RAIZ, f))) throw new Error(p.codigo + ": no existe la foto " + f);
}
for (const c of CLIENTES) if (!fs.existsSync(path.join(RAIZ, c.logo))) throw new Error("No existe el logo " + c.logo);

// index.html
const usadas = CATEGORIAS.filter((c) => c === "Todos" || PRODUCTOS.some((p) => p.categoria === c));
const filtros = '<div class="filters" role="group" aria-label="Categorías">' + usadas.map((c, i) =>
  '<button type="button" class="filter' + (i ? "" : " is-active") + '" aria-pressed="' + (i ? "false" : "true") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>"
).join("") + "</div>";
index = reemplazar(index, "GOOGLE", "  " + ETIQUETA_GOOGLE + "\n  ");
index = reemplazar(index, "SEO", "  " + seoInicio() + "\n  ");
index = reemplazar(index, "PRODUCTOS", filtros + '\n<div class="grid" id="product-grid">\n' + PRODUCTOS.map(tarjeta).join("\n") + "\n</div>");
index = reemplazar(index, "CLIENTES", '<div class="clients">\n' + CLIENTES.map((c) =>
  '<figure class="client" title="' + esc(c.nombre) + '"><img src="' + esc(abs(c.logo)) + '" alt="' + esc(c.nombre) + '" loading="lazy"></figure>'
).join("\n") + "\n</div>");
fs.writeFileSync(rutaIndex, index);

// páginas de producto (se borran las anteriores para no dejar páginas viejas)
const dirProductos = path.join(RAIZ, "productos");
fs.rmSync(dirProductos, { recursive: true, force: true });
for (const p of PRODUCTOS) {
  const dir = path.join(dirProductos, slug(p));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), paginaProducto(p, cabecera, pie));
}

// 404
fs.writeFileSync(path.join(RAIZ, "404.html"), pagina({
  cabeza: '<title>Página no encontrada | Crear-Tex</title>\n  <meta name="robots" content="noindex">',
  cabecera, pie,
  main: `<main class="notfound">
  <div class="wrap">
    <p class="tag">● Error 404</p>
    <h1>No encontramos esta página.</h1>
    <p>Puede que el producto haya cambiado de nombre. Revisa nuestro catálogo completo.</p>
    <a class="btn btn--accent" href="/#productos">Ver productos</a>
  </div>
</main>`
}));

// Política de privacidad
fs.mkdirSync(path.join(RAIZ, "privacidad"), { recursive: true });
fs.writeFileSync(path.join(RAIZ, "privacidad", "index.html"), pagina({
  cabeza: metas({
    titulo: "Política de privacidad | Crear-Tex",
    desc: "Cómo Crear-Tex usa los datos que compartes al cotizar por WhatsApp y las herramientas de medición de su sitio web.",
    url: SITIO + "/privacidad/", imagen: SITIO + OG_IMAGEN, tipo: "website"
  }),
  cabecera, pie,
  main: `<main class="legal">
  <div class="wrap legal__wrap">
    <nav class="crumbs" aria-label="Ruta"><a href="/">Inicio</a><span aria-hidden="true">›</span><span>Política de privacidad</span></nav>
    <h1>Política de privacidad</h1>
    <p class="legal__fecha">Última actualización: 5 de diciembre de 2026</p>

    <p>En Crear-Tex (Inversiones y Confecciones Echevarria SAC) cuidamos los datos de quienes visitan <strong>creartexperu.com</strong> y nos piden cotizaciones. Aquí explicamos, en pocas palabras, qué datos usamos y para qué, conforme a la Ley N.° 29733, Ley de Protección de Datos Personales del Perú, y su reglamento.</p>

    <h2>1. Qué datos recogemos</h2>
    <ul class="checklist">
      <li><strong>Lo que nos escribes por WhatsApp:</strong> tu nombre o el de tu empresa, número de teléfono, ciudad de entrega, los productos que te interesan y el logo o diseño que nos envías.</li>
      <li><strong>Tu lista "Mi cotización":</strong> los productos, colores y cantidades que eliges se guardan solo en tu navegador. No llegan a nosotros hasta que tú pulsas "Enviar cotización por WhatsApp".</li>
      <li><strong>Datos de navegación:</strong> páginas visitadas, tipo de dispositivo, ciudad aproximada y cómo llegaste al sitio, mediante cookies y herramientas de medición.</li>
    </ul>

    <h2>2. Para qué los usamos</h2>
    <ul class="checklist">
      <li>Preparar tu cotización, coordinar el diseño, la producción y el envío de tu pedido.</li>
      <li>Responder tus consultas y darte seguimiento.</li>
      <li>Entender qué productos y páginas interesan más, para mejorar el sitio.</li>
      <li>Mostrar anuncios de Crear-Tex en Facebook e Instagram a personas interesadas en nuestros productos.</li>
    </ul>
    <p>No vendemos ni alquilamos tus datos a terceros.</p>

    <h2>3. Cookies y herramientas de terceros</h2>
    <p>Este sitio usa:</p>
    <ul class="checklist">
      <li><strong>Google Analytics</strong>, de Google, para medir visitas de forma estadística.</li>
      <li><strong>Píxel de Meta</strong>, de Meta Platforms (Facebook e Instagram), para medir y mejorar nuestros anuncios.</li>
      <li><strong>WhatsApp</strong>, de Meta Platforms, para recibir y responder tus cotizaciones.</li>
    </ul>
    <p>Estas empresas pueden tratar datos fuera del Perú según sus propias políticas de privacidad. Puedes borrar o bloquear las cookies desde la configuración de tu navegador, y administrar tus preferencias de anuncios en tu cuenta de Facebook o Instagram.</p>

    <h2>4. Cuánto tiempo los guardamos</h2>
    <p>Conservamos los datos de tus pedidos y conversaciones mientras sean necesarios para atenderte, cumplir con garantías y con obligaciones contables y tributarias. Después los eliminamos.</p>

    <h2>5. Tus derechos</h2>
    <p>Puedes pedirnos en cualquier momento acceder a tus datos, corregirlos, eliminarlos u oponerte a su uso. Escríbenos por <a class="js-wa" data-msg="Hola Crear-Tex, quiero hacer una consulta sobre mis datos personales." href="#">WhatsApp al 980 852 515</a> y te responderemos lo antes posible. Si no quedas conforme, puedes acudir a la Autoridad Nacional de Protección de Datos Personales del Ministerio de Justicia y Derechos Humanos.</p>

    <h2>6. Cambios en esta política</h2>
    <p>Si cambiamos esta política, publicaremos la nueva versión en esta misma página con su fecha de actualización.</p>
  </div>
</main>`
}));

// sitemap y robots
const urls = [SITIO + "/", SITIO + "/privacidad/"].concat(PRODUCTOS.map((p) => SITIO + urlProducto(p)));
fs.writeFileSync(path.join(RAIZ, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => "  <url><loc>" + u + "</loc><lastmod>" + hoy + "</lastmod></url>").join("\n") + "\n</urlset>\n");
fs.writeFileSync(path.join(RAIZ, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + SITIO + "/sitemap.xml\n");

console.log("Listo: index.html, " + PRODUCTOS.length + " páginas de producto, 404.html, privacidad, sitemap.xml y robots.txt");
