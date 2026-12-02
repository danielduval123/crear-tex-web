/*
  CATÁLOGO DE CREAR-TEX
  ---------------------
  Para agregar, quitar o editar productos solo modifica esta lista.
  - codigo:    el código que el cliente usa para pedir (aparece en la píldora)
  - categoria: debe coincidir con una de CATEGORIAS
  - foto:      ruta a una foto real (ej. "assets/productos/p01.jpg").
               Si se deja vacío, se muestra una ilustración de la prenda.
  - fotos:     para VARIAS fotos usa una lista en lugar de "foto", ej.:
               fotos: ["assets/productos/p01-1.jpg", "assets/productos/p01-2.jpg"]
               Se pasan deslizando (celular) o con flechas, y se abren en grande al tocarlas.
  - icono:     ilustración que se usa cuando no hay foto
               (polo, camisa, chaleco, casaca, gorra, bolsa, mandil)
*/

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

const PRODUCTOS = [
  { codigo: "P01", categoria: "Polos", nombre: "Polo pique con cuello", detalle: "Bordado del logo en pecho. Ideal para oficinas, inmobiliarias y ventas.", icono: "polo", fotos: ["assets/productos/p01-1-azul.jpg", "assets/productos/p01-2-amarillo.jpg", "assets/productos/p01-3-blanco-dama.jpg", "assets/productos/p01-4-negro-verde.jpg", "assets/productos/p01-5-verde-lima.jpg", "assets/productos/p01-6-celeste.jpg", "assets/productos/p01-7-blanco-rayas.jpg", "assets/productos/p01-8-blanco-menta.jpg", "assets/productos/p01-9-blanco-manga-larga.jpg"] },
  { codigo: "P02", categoria: "Polos", nombre: "Polo cuello redondo", detalle: "Estampado o bordado. Para equipos de atención, eventos y promociones.", icono: "polo", fotos: ["assets/productos/p02-1-blanco.jpg", "assets/productos/p02-2-colores.jpg"] },
  { codigo: "P03", categoria: "Polos", nombre: "Polo deportivo dry-fit", detalle: "Tela que respira. Perfecto para gimnasios y colegios.", icono: "polo", fotos: ["assets/productos/p03-1-azul.jpg", "assets/productos/p03-2-crema.jpg", "assets/productos/p03-3-conjunto.jpg"] },

  { codigo: "C01", categoria: "Camisas", nombre: "Camisa oxford manga larga", detalle: "Bordado en pecho. Look corporativo para recepción y gerencia.", icono: "camisa", fotos: ["assets/productos/c01-1-celeste.jpg", "assets/productos/c01-2-blanca.jpg", "assets/productos/c01-3-gris.jpg"] },
  { codigo: "C02", categoria: "Camisas", nombre: "Camisa drill de trabajo", detalle: "Drill resistente con cintas reflectivas. Para ferreterías, talleres, obra y campo.", icono: "camisa", fotos: ["assets/productos/c02-1-azul.jpg", "assets/productos/c02-2-naranja.jpg"] },

  { codigo: "V01", categoria: "Chalecos", nombre: "Chaleco corporativo", detalle: "Acolchado, con logo bordado en pecho y espalda. Para ventas, eventos y personal de campo.", icono: "chaleco", foto: "assets/productos/v01-1-negro.jpg" },
  { codigo: "V02", categoria: "Chalecos", nombre: "Chaleco multibolsillo", detalle: "Práctico y resistente, con tu marca bien visible.", icono: "chaleco", foto: "assets/productos/v02-1-azul.jpg" },

  { codigo: "K01", categoria: "Casacas", nombre: "Casaca cortavientos", detalle: "Ligera e impermeable, con logo bordado.", icono: "casaca", foto: "assets/productos/k01-1-azul.jpg" },
  { codigo: "K02", categoria: "Casacas", nombre: "Casaca polar", detalle: "Abriga sin pesar. Para temporada de frío y personal de turno.", icono: "casaca", foto: "assets/productos/k02-1-gris.jpg" },
  { codigo: "K03", categoria: "Casacas", nombre: "Casaca softshell", detalle: "Repele el viento y la lluvia ligera, con interior suave. Logo bordado en pecho.", icono: "casaca", foto: "assets/productos/k03-1-gris.jpg" },
  { codigo: "K04", categoria: "Casacas", nombre: "Casaca acolchada", detalle: "Abrigadora, con capucha y relleno térmico. Logo bordado en pecho. Ideal para frío intenso y trabajo al aire libre.", icono: "casaca", foto: "assets/productos/k04-1-negro.jpg" },

  { codigo: "G01", categoria: "Gorras", nombre: "Gorra drill bordada", detalle: "Clásica de 6 paneles con logo bordado al frente.", icono: "gorra", fotos: ["assets/productos/g01-1-frente.jpg", "assets/productos/g01-2-lateral.jpg", "assets/productos/g01-3-posterior.jpg"] },
  { codigo: "G02", categoria: "Gorras", nombre: "Gorra trucker", detalle: "Frente bordado y malla trasera. Para cafeterías, eventos y merch.", icono: "gorra", fotos: ["assets/productos/g02-1-frente.jpg", "assets/productos/g02-2-posterior.jpg"] },

  { codigo: "M01", categoria: "Merch y eventos", nombre: "Tote bag personalizada", detalle: "Bolsa de tela estampada para tu marca, ferias y regalos.", icono: "bolsa", foto: "assets/productos/m01-1-tote.jpg" },
  { codigo: "M02", categoria: "Merch y eventos", nombre: "Mandil con logo", detalle: "Para restaurantes, cafeterías y cocina.", icono: "mandil", foto: "assets/productos/m02-1-mandil.jpg" }
];

/*
  EMPRESAS QUE CONFIARON EN CREAR-TEX
  -----------------------------------
  Guarda cada logo en assets/clientes/ (PNG con fondo transparente o SVG se ven mejor)
  y agrega una línea por empresa. Pide permiso al cliente antes de mostrar su logo.
  Mientras esta lista esté vacía, la sección no aparece en la página.
  Ejemplo:
    { nombre: "Inmobiliaria Ejemplo", logo: "assets/clientes/inmobiliaria-ejemplo.png" },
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
