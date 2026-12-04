# Crear-Tex · creartexperu.com

Sitio web estático (HTML, CSS y JavaScript) publicado con GitHub Pages en **https://creartexperu.com**.

## Cómo editar productos

1. Abre `productos.js` y edita el producto (nombre, descripción, `caracteristicas`, `colores`, `tallas`, `tecnicas`, `fotos`).
   - Las fotos van en `assets/productos/` (la primera de la lista es la principal).
   - Cada color puede tener `foto` para que al elegirlo se muestre esa imagen.
2. Ejecuta el generador (necesita Node.js):

   ```bash
   node tools/generar.js
   ```

   Esto vuelve a crear las tarjetas de `index.html`, una página por producto en `productos/`, `sitemap.xml`, `robots.txt` y `404.html`.
3. Sube los cambios a `main`. GitHub Pages publica en uno o dos minutos.

## Lista de cotización

El botón "Mi cotización" guarda los productos, colores, cantidades y notas en el navegador del cliente y los envía por WhatsApp al número definido en `WHATSAPP` (`productos.js`). No hay pagos en la web.
