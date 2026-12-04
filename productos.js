/*
  CATÁLOGO DE CREAR-TEX
  =====================
  Este archivo es la fuente de todo el catálogo. Después de editarlo hay que
  volver a generar las páginas con:   node tools/generar.js
  (eso actualiza las tarjetas de la página principal, las páginas de cada
  producto y el sitemap para Google).

  Campos de cada producto:
  - codigo:          código que el cliente usa para pedir (ej. "P01")
  - categoria:       debe coincidir con una de CATEGORIAS
  - nombre:          nombre del producto
  - detalle:         frase corta que sale en la tarjeta del catálogo
  - descripcion:     párrafo más largo para la página del producto
  - caracteristicas: lista de puntos que salen en la página del producto
  - colores:         lista de colores disponibles:
                       { nombre: "Azul marino", hex: "#1B2A4A" }
                     · hex2: segundo color para prendas de dos tonos
                     · foto: número de la foto (empezando en 0) que se muestra
                             al elegir ese color
  - tallas:          texto con las tallas disponibles
  - tecnicas:        técnicas de personalización (Bordado, Estampado)
  - fotos:           lista de fotos; la primera es la principal
  - icono:           dibujo que se usa si el producto no tiene fotos
                     (polo, camisa, chaleco, casaca, gorra, bolsa, mandil)
*/

const SITIO = "https://creartexperu.com";
const WHATSAPP = "51980852515"; // 51 = Perú + 980 852 515

const CATEGORIAS = [
  "Todos",
  "Polos",
  "Camisas",
  "Chalecos",
  "Casacas",
  "Gorras",
  "Merch y eventos"
];

const TALLAS_ROPA = "S, M, L, XL y XXL (otras tallas a consultar)";

const PRODUCTOS = [
  {
    codigo: "P01", categoria: "Polos", nombre: "Polo pique con cuello", icono: "polo",
    detalle: "Bordado del logo en pecho. Ideal para oficinas, inmobiliarias y ventas.",
    descripcion: "El clásico uniforme corporativo. Tela pique de buena caída, cuello y puños tejidos y tu logo bordado en el pecho. Puedes combinar colores en cuello, mangas y ribetes para que el polo tenga la identidad de tu marca.",
    caracteristicas: [
      "Tela pique, resistente y de buena caída",
      "Cuello y puños tejidos, con opción de ribetes en contraste",
      "Tapeta con 3 botones",
      "Modelos para caballero y dama",
      "Manga corta o manga larga",
      "Combinación de colores en cuello, mangas y cuerpo"
    ],
    colores: [
      { nombre: "Azul marino", hex: "#1B2A4A", foto: 0 },
      { nombre: "Amarillo con azul marino", hex: "#F2B705", hex2: "#1B2A4A", foto: 1 },
      { nombre: "Blanco", hex: "#FFFFFF", foto: 2 },
      { nombre: "Negro con verde olivo", hex: "#111111", hex2: "#5B6B2F", foto: 3 },
      { nombre: "Verde botella con lima", hex: "#173F2E", hex2: "#A4E22B", foto: 4 },
      { nombre: "Celeste con azul marino", hex: "#5B8FCF", hex2: "#1B2A4A", foto: 5 },
      { nombre: "Blanco con verde menta", hex: "#FFFFFF", hex2: "#7FB8A8", foto: 7 },
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Gris", hex: "#8A8F98" },
      { nombre: "Rojo", hex: "#C62828" }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Bordado", "Estampado"],
    fotos: ["assets/productos/p01-1-azul.jpg", "assets/productos/p01-2-amarillo.jpg", "assets/productos/p01-3-blanco-dama.jpg", "assets/productos/p01-4-negro-verde.jpg", "assets/productos/p01-5-verde-lima.jpg", "assets/productos/p01-6-celeste.jpg", "assets/productos/p01-7-blanco-rayas.jpg", "assets/productos/p01-8-blanco-menta.jpg", "assets/productos/p01-9-blanco-manga-larga.jpg"]
  },
  {
    codigo: "P02", categoria: "Polos", nombre: "Polo cuello redondo", icono: "polo",
    detalle: "Estampado o bordado. Para equipos de atención, eventos y promociones.",
    descripcion: "Cómodo y versátil, para el día a día de tu equipo o para eventos y activaciones de marca. Lleva tu logo en el pecho, la espalda o la manga.",
    caracteristicas: [
      "Tela jersey suave y fresca",
      "Cuello redondo reforzado",
      "Logo en pecho, espalda o manga",
      "Ideal para uniformes diarios, eventos y promociones"
    ],
    colores: [
      { nombre: "Blanco", hex: "#FFFFFF", foto: 0 },
      { nombre: "Negro", hex: "#111111", foto: 1 },
      { nombre: "Gris jaspeado", hex: "#9A9EA5", foto: 1 },
      { nombre: "Azul marino", hex: "#1B2A4A", foto: 1 },
      { nombre: "Celeste", hex: "#A8C6E6", foto: 1 },
      { nombre: "Rojo", hex: "#C62828" }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Estampado", "Bordado"],
    fotos: ["assets/productos/p02-1-blanco.jpg", "assets/productos/p02-2-colores.jpg"]
  },
  {
    codigo: "P03", categoria: "Polos", nombre: "Polo deportivo dry-fit", icono: "polo",
    detalle: "Tela que respira. Perfecto para gimnasios y colegios.",
    descripcion: "Tela dry-fit ligera que ayuda a mantener el cuerpo seco durante la actividad. Diseñamos la combinación de colores y franjas de tu equipo; también lo hacemos como conjunto con short.",
    caracteristicas: [
      "Tela dry-fit ligera y transpirable",
      "Seca rápido y no pesa",
      "Diseño de franjas y colores a tu medida",
      "Disponible como polo solo o conjunto con short"
    ],
    colores: [
      { nombre: "Azul eléctrico", hex: "#1D3FB8", hex2: "#3DA9FC", foto: 0 },
      { nombre: "Crema con azul marino", hex: "#EFE6D2", hex2: "#1B2A4A", foto: 1 },
      { nombre: "Blanco con celeste", hex: "#FFFFFF", hex2: "#23B5D3", foto: 2 },
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Rojo", hex: "#C62828" },
      { nombre: "Verde", hex: "#2E7D32" }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Estampado", "Bordado"],
    fotos: ["assets/productos/p03-1-azul.jpg", "assets/productos/p03-2-crema.jpg", "assets/productos/p03-3-conjunto.jpg"]
  },
  {
    codigo: "C01", categoria: "Camisas", nombre: "Camisa oxford manga larga", icono: "camisa",
    detalle: "Bordado en pecho. Look corporativo para recepción y gerencia.",
    descripcion: "La camisa que le da a tu equipo un look ejecutivo. Tela oxford, cuello con botones y bolsillo en el pecho, con tu logo bordado.",
    caracteristicas: [
      "Tela oxford de textura fina",
      "Cuello con botones (button-down)",
      "Bolsillo en el pecho",
      "Puños con botón",
      "Logo bordado en pecho o manga"
    ],
    colores: [
      { nombre: "Celeste", hex: "#A9C7EC", foto: 0 },
      { nombre: "Blanco", hex: "#FFFFFF", foto: 1 },
      { nombre: "Gris", hex: "#9EA3AA", foto: 2 }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Bordado"],
    fotos: ["assets/productos/c01-1-celeste.jpg", "assets/productos/c01-2-blanca.jpg", "assets/productos/c01-3-gris.jpg"]
  },
  {
    codigo: "C02", categoria: "Camisas", nombre: "Camisa drill de trabajo", icono: "camisa",
    detalle: "Drill resistente con cintas reflectivas. Para ferreterías, talleres, obra y campo.",
    descripcion: "Hecha para el trabajo pesado. Tela drill resistente, cintas reflectivas para que tu personal sea visible y dos bolsillos con tapa.",
    caracteristicas: [
      "Tela drill resistente",
      "Cintas reflectivas en torso y mangas",
      "Dos bolsillos con tapa en el pecho",
      "Manga larga con puño",
      "Logo bordado en pecho y espalda"
    ],
    colores: [
      { nombre: "Azul marino", hex: "#1B2A4A", foto: 0 },
      { nombre: "Naranja", hex: "#F26B1D", foto: 1 }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Bordado", "Estampado"],
    fotos: ["assets/productos/c02-1-azul.jpg", "assets/productos/c02-2-naranja.jpg"]
  },
  {
    codigo: "V01", categoria: "Chalecos", nombre: "Chaleco corporativo", icono: "chaleco",
    detalle: "Acolchado, con logo bordado en pecho y espalda. Para ventas, eventos y personal de campo.",
    descripcion: "Abriga sin quitar libertad a los brazos. Chaleco acolchado con cuello alto y bolsillos con cierre, ideal para equipos de ventas y personal de campo.",
    caracteristicas: [
      "Acolchado ligero que abriga",
      "Cuello alto y cierre frontal",
      "Bolsillos laterales con cierre",
      "Logo bordado en pecho y espalda"
    ],
    colores: [
      { nombre: "Negro", hex: "#111111", foto: 0 },
      { nombre: "Azul marino", hex: "#1B2A4A" },
      { nombre: "Gris", hex: "#6B7078" }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Bordado"],
    fotos: ["assets/productos/v01-1-negro.jpg"]
  },
  {
    codigo: "V02", categoria: "Chalecos", nombre: "Chaleco multibolsillo", icono: "chaleco",
    detalle: "Práctico y resistente, con tu marca bien visible.",
    descripcion: "Para quien necesita tener sus herramientas a la mano. Tela resistente, varios bolsillos y espalda con forro de malla para que respire.",
    caracteristicas: [
      "Tela resistente tipo drill",
      "Cuatro bolsillos con tapa y dos con cierre",
      "Forro de malla transpirable",
      "Cierre frontal",
      "Logo bordado en pecho y espalda"
    ],
    colores: [
      { nombre: "Azul marino", hex: "#1B2A4A", foto: 0 },
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Beige", hex: "#C8B48A" }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Bordado", "Estampado"],
    fotos: ["assets/productos/v02-1-azul.jpg"]
  },
  {
    codigo: "K01", categoria: "Casacas", nombre: "Casaca cortavientos", icono: "casaca",
    detalle: "Ligera e impermeable, con logo bordado.",
    descripcion: "Ligera y práctica para el día a día. Protege del viento y la lluvia ligera, con capucha ajustable y bolsillos con cierre.",
    caracteristicas: [
      "Tela ligera que repele el agua",
      "Capucha con ajuste",
      "Forro interior de malla",
      "Bolsillos con cierre",
      "Puños y basta elásticos"
    ],
    colores: [
      { nombre: "Azul marino", hex: "#1B2A4A", foto: 0 },
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Gris", hex: "#6B7078" }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Bordado", "Estampado"],
    fotos: ["assets/productos/k01-1-azul.jpg"]
  },
  {
    codigo: "K02", categoria: "Casacas", nombre: "Casaca polar", icono: "casaca",
    detalle: "Abriga sin pesar. Para temporada de frío y personal de turno.",
    descripcion: "Abrigo suave y ligero para temporada de frío o turnos de noche. Tela polar con cuello alto y cierre completo.",
    caracteristicas: [
      "Tela polar suave y abrigadora",
      "Cuello alto y cierre completo",
      "Bolsillos laterales con cierre",
      "Puños elásticos"
    ],
    colores: [
      { nombre: "Gris", hex: "#6B7078", foto: 0 },
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Azul marino", hex: "#1B2A4A" }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Bordado"],
    fotos: ["assets/productos/k02-1-gris.jpg"]
  },
  {
    codigo: "K03", categoria: "Casacas", nombre: "Casaca softshell", icono: "casaca",
    detalle: "Repele el viento y la lluvia ligera, con interior suave. Logo bordado en pecho.",
    descripcion: "Un look ejecutivo que también abriga. Tela softshell que corta el viento y repele la lluvia ligera, con interior suave.",
    caracteristicas: [
      "Tela softshell que repele el viento y la lluvia ligera",
      "Interior suave y abrigador",
      "Cuello alto y cierre completo",
      "Bolsillos con cierre"
    ],
    colores: [
      { nombre: "Gris", hex: "#5F646C", foto: 0 },
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Azul marino", hex: "#1B2A4A" }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Bordado"],
    fotos: ["assets/productos/k03-1-gris.jpg"]
  },
  {
    codigo: "K04", categoria: "Casacas", nombre: "Casaca acolchada", icono: "casaca",
    detalle: "Abrigadora, con capucha y relleno térmico. Logo bordado en pecho. Ideal para frío intenso y trabajo al aire libre.",
    descripcion: "Para frío intenso y trabajo al aire libre. Casaca acolchada con relleno térmico y capucha ajustable.",
    caracteristicas: [
      "Relleno térmico acolchado",
      "Capucha con ajuste",
      "Cierre completo",
      "Bolsillos laterales",
      "Puños elásticos"
    ],
    colores: [
      { nombre: "Negro", hex: "#111111", foto: 0 },
      { nombre: "Azul marino", hex: "#1B2A4A" },
      { nombre: "Gris", hex: "#6B7078" }
    ],
    tallas: TALLAS_ROPA,
    tecnicas: ["Bordado"],
    fotos: ["assets/productos/k04-1-negro.jpg"]
  },
  {
    codigo: "G01", categoria: "Gorras", nombre: "Gorra drill bordada", icono: "gorra",
    detalle: "Clásica de 6 paneles con logo bordado al frente.",
    descripcion: "La gorra clásica que nunca falla. Seis paneles, cierre regulable y tu logo bordado al frente, al costado o atrás.",
    caracteristicas: [
      "Tela drill de 6 paneles",
      "Cierre regulable con hebilla metálica",
      "Bordado al frente, al costado o atrás",
      "Visera curva"
    ],
    colores: [
      { nombre: "Beige", hex: "#D8C3A0", foto: 0 },
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Azul marino", hex: "#1B2A4A" },
      { nombre: "Blanco", hex: "#FFFFFF" },
      { nombre: "Rojo", hex: "#C62828" }
    ],
    tallas: "Talla única regulable",
    tecnicas: ["Bordado"],
    fotos: ["assets/productos/g01-1-frente.jpg", "assets/productos/g01-2-lateral.jpg", "assets/productos/g01-3-posterior.jpg"]
  },
  {
    codigo: "G02", categoria: "Gorras", nombre: "Gorra trucker", icono: "gorra",
    detalle: "Frente bordado y malla trasera. Para cafeterías, eventos y merch.",
    descripcion: "Fresca y con estilo. Frente bordado con tu logo y malla trasera que deja respirar.",
    caracteristicas: [
      "Frente de tela para el bordado",
      "Malla trasera transpirable",
      "Cierre regulable a presión",
      "Combinación de colores en frente, visera y malla"
    ],
    colores: [
      { nombre: "Blanco con azul marino", hex: "#FFFFFF", hex2: "#1B2A4A", foto: 0 },
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Blanco con negro", hex: "#FFFFFF", hex2: "#111111" }
    ],
    tallas: "Talla única regulable",
    tecnicas: ["Bordado"],
    fotos: ["assets/productos/g02-1-frente.jpg", "assets/productos/g02-2-posterior.jpg"]
  },
  {
    codigo: "M01", categoria: "Merch y eventos", nombre: "Tote bag personalizada", icono: "bolsa",
    detalle: "Bolsa de tela estampada para tu marca, ferias y regalos.",
    descripcion: "Una bolsa de tela que tus clientes van a usar todos los días, con tu marca a la vista. Ideal para ferias, eventos y regalos corporativos.",
    caracteristicas: [
      "Tela resistente tipo lona",
      "Asas largas para llevar al hombro",
      "Estampado de tu logo o diseño",
      "Reutilizable"
    ],
    colores: [
      { nombre: "Crudo", hex: "#EFE6D2", foto: 0 },
      { nombre: "Negro", hex: "#111111" }
    ],
    tallas: "Talla única",
    tecnicas: ["Estampado"],
    fotos: ["assets/productos/m01-1-tote.jpg"]
  },
  {
    codigo: "M02", categoria: "Merch y eventos", nombre: "Mandil con logo", icono: "mandil",
    detalle: "Para restaurantes, cafeterías y cocina.",
    descripcion: "Para cocina, barra o atención al público. Mandil resistente con tiras regulables y bolsillo frontal.",
    caracteristicas: [
      "Tela resistente y fácil de lavar",
      "Tira de cuello regulable con hebilla",
      "Bolsillo frontal dividido",
      "Tiras en color de contraste a elección"
    ],
    colores: [
      { nombre: "Negro con verde", hex: "#111111", hex2: "#4F7A28", foto: 0 },
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Azul marino", hex: "#1B2A4A" }
    ],
    tallas: "Talla única",
    tecnicas: ["Bordado", "Estampado"],
    fotos: ["assets/productos/m02-1-mandil.jpg"]
  }
];

/*
  EMPRESAS QUE CONFIARON EN CREAR-TEX
  -----------------------------------
  Guarda cada logo en assets/clientes/ y agrega una línea por empresa.
  Pide permiso al cliente antes de mostrar su logo.
*/
const CLIENTES = [
  { nombre: "Universidad César Vallejo", logo: "assets/clientes/ucv.png" },
  { nombre: "Arq Crea", logo: "assets/clientes/arq-crea.png" },
  { nombre: "Agroteam", logo: "assets/clientes/agroteam.png" },
  { nombre: "Muchik Fertilizantes", logo: "assets/clientes/muchik.png" },
  { nombre: "Inversiones J&M", logo: "assets/clientes/inversiones-jm.png" },
  { nombre: "Instituto Vial Provincial", logo: "assets/clientes/instituto-vial-provincial.png" },
  { nombre: "Restaurante El Barquero", logo: "assets/clientes/el-barquero.png" },
  { nombre: "XDAO", logo: "assets/clientes/xdao.png" },
  { nombre: "Hotel Puñuykuna", logo: "assets/clientes/hotel-punuykuna.png" },
  { nombre: "Botica Kaorifarma", logo: "assets/clientes/botica-kaorifarma.png" },
  { nombre: "Geoinpack", logo: "assets/clientes/geoinpack.png" },
  { nombre: "Inversiones CrediPiura", logo: "assets/clientes/credipiura.png" },
  { nombre: "Universidad del Arte", logo: "assets/clientes/universidad-del-arte.png" },
  { nombre: "Constructora Los Alpes", logo: "assets/clientes/los-alpes.png" },
  { nombre: "World Tech Perú", logo: "assets/clientes/world-tech.png" },
  { nombre: "Reagents Perú", logo: "assets/clientes/reagents-peru.png" },
  { nombre: "Alimento Balanceado La Criollita", logo: "assets/clientes/la-criollita.png" },
  { nombre: "Agua de Mesa Camila", logo: "assets/clientes/agua-camila.png" },
  { nombre: "Ohana Grupo Inmobiliario", logo: "assets/clientes/ohana.png" },
  { nombre: "Dodo Market", logo: "assets/clientes/dodo-market.png" },
];

/* Para que el generador (node tools/generar.js) pueda leer estos datos */
if (typeof module !== "undefined") module.exports = { SITIO, WHATSAPP, CATEGORIAS, PRODUCTOS, CLIENTES };
