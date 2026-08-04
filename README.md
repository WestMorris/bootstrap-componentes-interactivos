# Bootstrap Componentes Interactivos

Demo web estatica en español para una clase breve de Bootstrap 5.3.8. La pagina muestra componentes reales, controles guiados para modificar clases y el codigo HTML generado al lado de cada ejemplo.

## Objetivo

El proyecto acompaña una presentacion de Programacion IV sobre Bootstrap. Sirve para demostrar de forma practica como usar:

- Instalacion por CDN.
- Sistema grid con containers, rows y columns.
- Botones con variantes, tamaños y outline.
- Cards con imagen, texto y boton.
- Navbar responsive, dropdown, breadcrumb y paginacion.
- Formularios con inputs, selects, checks y validacion.
- Componentes de feedback: alerts, badges, progress, list group, spinner, tooltip, popover y toast.
- Componentes interactivos: modal, accordion, offcanvas, collapse y carousel.
- Footer estructural con enlaces e informacion final.

## Como usar

Abre `index.html` en el navegador. No hace falta instalar dependencias ni ejecutar un servidor local.

Tambien puedes servirlo con cualquier servidor estatico, por ejemplo:

```bash
python3 -m http.server 8080
```

Luego entra a:

```text
http://localhost:8080
```

## Demo publicada

La version desplegada por SSH esta disponible en:

```text
http://147.15.94.225/
```

En el servidor se usa `bootstrap-demo.service` para servir los archivos en `8090` y una regla dinamica de Traefik para exponer la demo por HTTP en el puerto publico `80`.

## Bootstrap 5.3.8

La demo usa los CDN oficiales de Bootstrap 5.3.8:

```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
```

El bundle JavaScript incluye Popper, necesario para componentes como dropdowns, modals, offcanvas, tooltips y popovers.

Para que la clase tambien funcione sin internet, el proyecto incluye una copia local oficial en `vendor/bootstrap/` como respaldo.

## Estructura

```text
.
├── index.html
├── styles.css
├── script.js
├── deploy/
├── vendor/bootstrap/
└── README.md
```

## Referencias

- [Bootstrap 5.3 - Get started](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Bootstrap Components](https://getbootstrap.com/docs/5.3/components/)
- [Bootstrap Grid](https://getbootstrap.com/docs/5.3/layout/grid/)
