# Fiesta Nacional de la Piedra Laja

Sitio estático en HTML, CSS y JavaScript. Para probarlo, abrí `index.html` en el navegador. El mapa embebido y los buscadores de alojamiento requieren conexión a Internet.

## Publicar en GitHub Pages

1. Creá un repositorio público y subí los archivos de este ZIP directamente a su raíz.
2. En **Settings → Pages**, elegí **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Guardá la selección.
3. Probá la dirección de GitHub Pages que aparece en esa pantalla.
4. En **Custom domain**, ingresá `www.fiestapiedralaja.com.ar`. En el proveedor DNS, agregá un CNAME llamado `www` que apunte a `TU-USUARIO.github.io`, reemplazando `TU-USUARIO` por el usuario u organización dueña del repositorio. Si usás Cloudflare, dejalo en **Solo DNS** durante la configuración.
5. Cuando GitHub valide el DNS y emita el certificado, activá **Enforce HTTPS**.

## Actualizar información

- Editá `index.html` para agregar alojamientos, confirmar la grilla por noche o actualizar teléfonos y enlaces.
- `script.js` contiene la fecha de inicio de la cuenta regresiva en hora argentina.
- `styles.css` contiene los estilos y la distribución para celular.
- El mapa está centrado en Los Menucos.
