# Crear-Tex · Página web

Página informativa de Crear-Tex: catálogo de productos por categorías, quiénes somos, cómo pedir, reseñas y botones directos a WhatsApp (sin carrito de compras).

## Cómo editar

- **Productos y categorías:** `productos.js` (código, nombre, detalle y foto de cada prenda).
- **Fotos reales:** guárdalas en `assets/productos/` y pon la ruta en el campo `foto` del producto. Para varias fotos usa `fotos: ["assets/productos/p01-1.jpg", "assets/productos/p01-2.jpg"]`.
- **Textos (quiénes somos, reseñas, pasos):** `index.html`.
- **Colores y estilos:** `styles.css` (paleta del Kit de Marca).
- **Número de WhatsApp:** constante `WHATSAPP` en `productos.js`.

Es un sitio estático (HTML, CSS y JS); no necesita instalar nada. Se publica con GitHub Pages desde la rama `main`.
