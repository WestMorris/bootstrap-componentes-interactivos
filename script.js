const defaults = {
  grid: { pattern: "3" },
  button: { variant: "primary", size: "", outline: false },
  card: { theme: "light", button: "success", image: true },
  nav: { theme: "light", active: "2" },
  form: { mode: "classic", validation: false },
  interactive: { component: "modal", tone: "primary" },
  footer: { theme: "dark", links: true }
};

const state = structuredClone(defaults);

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const pretty = (html) => html.trim().replace(/^\n+|\n+$/g, "");

const setPreview = (previewId, codeId, html) => {
  document.getElementById(previewId).innerHTML = html;
  document.getElementById(codeId).textContent = pretty(html);
};

const showToast = () => {
  const toastEl = document.getElementById("copyToast");
  bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 1700 }).show();
};

const renderGrid = () => {
  const count = Number(state.grid.pattern);
  const colClass = count === 2 ? "col-md-6" : count === 3 ? "col-md-4" : "col-md-3";
  const cells = Array.from({ length: count }, (_, index) => `
      <div class="${colClass}">
        <div class="grid-cell">Columna ${index + 1}</div>
      </div>`).join("");
  const html = `
<div class="container text-center">
  <div class="row g-3">
${cells}
  </div>
</div>`;
  setPreview("gridPreview", "gridCode", html);
};

const renderButton = () => {
  const mode = state.button.outline ? "outline-" : "";
  const size = state.button.size ? ` ${state.button.size}` : "";
  const html = `
<button type="button" class="btn btn-${mode}${state.button.variant}${size}">
  Boton Bootstrap
</button>`;
  setPreview("buttonPreview", "buttonCode", html);
};

const renderCard = () => {
  const theme = state.card.theme;
  const themed = theme === "light" ? "" : ` text-bg-${theme}`;
  const image = state.card.image ? `
  <div class="sample-img card-img-top" role="img" aria-label="Imagen decorativa de Bootstrap"></div>` : "";
  const bodyText = theme === "dark" || theme === "success" ? "text-white-50" : "text-body-secondary";
  const html = `
<div class="card${themed}" style="max-width: 22rem;">
${image}
  <div class="card-body">
    <h5 class="card-title">Tarjeta basica</h5>
    <p class="card-text ${bodyText}">Una card organiza imagen, texto y acciones dentro de un bloque reutilizable.</p>
    <a href="#" class="btn btn-${state.card.button}">Ver ejemplo</a>
  </div>
</div>`;
  setPreview("cardPreview", "cardCode", html);
};

const navClasses = () => {
  if (state.nav.theme === "dark") return { nav: "navbar navbar-expand-lg bg-dark navbar-dark", button: "btn-outline-light" };
  if (state.nav.theme === "success") return { nav: "navbar navbar-expand-lg bg-success navbar-dark", button: "btn-outline-light" };
  return { nav: "navbar navbar-expand-lg bg-body-tertiary", button: "btn-outline-success" };
};

const renderNav = () => {
  const classes = navClasses();
  const pages = [1, 2, 3].map((page) => {
    const active = String(page) === state.nav.active ? " active" : "";
    const current = active ? ' aria-current="page"' : "";
    return `<li class="page-item${active}"><a class="page-link" href="#"${current}>${page}</a></li>`;
  }).join("\n      ");
  const html = `
<nav class="${classes.nav}">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Mi sitio</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#demoNavbar" aria-controls="demoNavbar" aria-expanded="false" aria-label="Abrir menu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="demoNavbar">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item"><a class="nav-link active" href="#">Inicio</a></li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Temas</a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">Grid</a></li>
            <li><a class="dropdown-item" href="#">Componentes</a></li>
          </ul>
        </li>
      </ul>
      <button class="btn ${classes.button}" type="button">Accion</button>
    </div>
  </div>
</nav>
<nav aria-label="breadcrumb" class="mt-3">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="#">Clase</a></li>
    <li class="breadcrumb-item active" aria-current="page">Navegacion</li>
  </ol>
</nav>
<nav aria-label="Paginacion de ejemplo">
  <ul class="pagination mb-0">
      ${pages}
  </ul>
</nav>`;
  setPreview("navPreview", "navCode", html);
};

const renderForm = () => {
  const validated = state.form.validation;
  const formClass = validated ? "row g-3 was-validated" : "row g-3";
  const controls = state.form.mode === "floating" ? `
  <div class="col-md-6">
    <div class="form-floating">
      <input type="email" class="form-control" id="demoEmail" placeholder="nombre@correo.com" value="${validated ? "alumno@demo.com" : ""}" required>
      <label for="demoEmail">Correo</label>
      <div class="valid-feedback">Correo valido.</div>
    </div>
  </div>
  <div class="col-md-6">
    <div class="form-floating">
      <input type="password" class="form-control" id="demoPassword" placeholder="Password" ${validated ? "" : "required"}>
      <label for="demoPassword">Password</label>
      <div class="invalid-feedback">Ingresa una clave.</div>
    </div>
  </div>` : `
  <div class="col-md-6">
    <label for="demoEmail" class="form-label">Correo</label>
    <input type="email" class="form-control" id="demoEmail" value="${validated ? "alumno@demo.com" : ""}" required>
    <div class="valid-feedback">Correo valido.</div>
  </div>
  <div class="col-md-6">
    <label for="demoPassword" class="form-label">Password</label>
    <input type="password" class="form-control" id="demoPassword" ${validated ? "" : "required"}>
    <div class="invalid-feedback">Ingresa una clave.</div>
  </div>`;
  const html = `
<form class="${formClass}">
${controls}
  <div class="col-md-6">
    <label for="demoSelect" class="form-label">Curso</label>
    <select id="demoSelect" class="form-select" required>
      <option value="">Seleccionar...</option>
      <option selected>Programacion IV</option>
    </select>
  </div>
  <div class="col-md-6 d-flex align-items-end">
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="demoCheck" required>
      <label class="form-check-label" for="demoCheck">Acepto practicar Bootstrap</label>
    </div>
  </div>
  <div class="col-12">
    <button class="btn btn-success" type="submit">Enviar</button>
  </div>
</form>`;
  setPreview("formPreview", "formCode", html);
};

const interactiveTemplates = {
  modal: (tone) => `
<button type="button" class="btn btn-${tone}" data-bs-toggle="modal" data-bs-target="#demoModal">
  Abrir modal
</button>
<div class="modal fade" id="demoModal" tabindex="-1" aria-labelledby="demoModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="demoModalLabel">Modal Bootstrap</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
      </div>
      <div class="modal-body">Una ventana emergente para mensajes, formularios o confirmaciones.</div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
        <button type="button" class="btn btn-${tone}">Guardar</button>
      </div>
    </div>
  </div>
</div>`,
  accordion: (tone) => `
<div class="accordion" id="demoAccordion">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button text-bg-${tone}" type="button" data-bs-toggle="collapse" data-bs-target="#panelOne" aria-expanded="true" aria-controls="panelOne">
        Que aporta Bootstrap
      </button>
    </h2>
    <div id="panelOne" class="accordion-collapse collapse show" data-bs-parent="#demoAccordion">
      <div class="accordion-body">Componentes listos, estilos consistentes y diseño responsivo.</div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#panelTwo" aria-expanded="false" aria-controls="panelTwo">
        Cuando usarlo
      </button>
    </h2>
    <div id="panelTwo" class="accordion-collapse collapse" data-bs-parent="#demoAccordion">
      <div class="accordion-body">Cuando necesitas construir interfaces claras con rapidez.</div>
    </div>
  </div>
</div>`,
  offcanvas: (tone) => `
<button class="btn btn-${tone}" type="button" data-bs-toggle="offcanvas" data-bs-target="#demoOffcanvas" aria-controls="demoOffcanvas">
  Abrir menu lateral
</button>
<div class="offcanvas offcanvas-start" tabindex="-1" id="demoOffcanvas" aria-labelledby="demoOffcanvasLabel">
  <div class="offcanvas-header">
    <h5 class="offcanvas-title" id="demoOffcanvasLabel">Menu lateral</h5>
    <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button>
  </div>
  <div class="offcanvas-body">
    <p>El offcanvas sirve para menus, filtros o paneles secundarios.</p>
    <button class="btn btn-${tone}">Accion</button>
  </div>
</div>`,
  collapse: (tone) => `
<p>
  <button class="btn btn-${tone}" type="button" data-bs-toggle="collapse" data-bs-target="#demoCollapse" aria-expanded="false" aria-controls="demoCollapse">
    Mostrar contenido
  </button>
</p>
<div class="collapse" id="demoCollapse">
  <div class="component-note">
    Collapse permite ocultar y mostrar informacion sin recargar la pagina.
  </div>
</div>`,
  carousel: (tone) => `
<div id="demoCarousel" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner rounded">
    <div class="carousel-item active">
      <div class="mini-carousel-slide bg-${tone}">Slide 1</div>
    </div>
    <div class="carousel-item">
      <div class="mini-carousel-slide bg-dark">Slide 2</div>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#demoCarousel" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Anterior</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#demoCarousel" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Siguiente</span>
  </button>
</div>`
};

const renderInteractive = () => {
  const html = interactiveTemplates[state.interactive.component](state.interactive.tone);
  setPreview("interactivePreview", "interactiveCode", html);
};

const renderFooter = () => {
  const theme = state.footer.theme;
  const themeClass = theme === "light" ? "bg-body-tertiary text-body" : `text-bg-${theme}`;
  const linkClass = theme === "light" ? "link-dark" : "link-light";
  const links = state.footer.links ? `
    <ul class="nav justify-content-center gap-3 mb-3">
      <li><a class="${linkClass}" href="#">Inicio</a></li>
      <li><a class="${linkClass}" href="#">Componentes</a></li>
      <li><a class="${linkClass}" href="#">Contacto</a></li>
    </ul>` : "";
  const html = `
<footer class="footer-sample ${themeClass} rounded p-4 text-center">
  <h5 class="mb-2">Bootstrap Aula</h5>
  <p class="mb-3">Demo educativa para Programacion IV.</p>
${links}
  <small>&copy; 2026 Clase de Bootstrap. Todos los derechos reservados.</small>
</footer>`;
  setPreview("footerPreview", "footerCode", html);
};

const renderAll = () => {
  renderGrid();
  renderButton();
  renderCard();
  renderNav();
  renderForm();
  renderInteractive();
  renderFooter();
};

const resetDemo = (demo) => {
  Object.assign(state[demo], structuredClone(defaults[demo]));
  syncControls();
  renderAll();
};

const syncControls = () => {
  document.getElementById("gridPattern").value = state.grid.pattern;
  document.getElementById("buttonVariant").value = state.button.variant;
  document.getElementById("buttonSize").value = state.button.size;
  document.getElementById("buttonOutline").checked = state.button.outline;
  document.getElementById("cardTheme").value = state.card.theme;
  document.getElementById("cardButton").value = state.card.button;
  document.getElementById("cardImage").checked = state.card.image;
  document.getElementById("navTheme").value = state.nav.theme;
  document.getElementById("paginationActive").value = state.nav.active;
  document.getElementById("formMode").value = state.form.mode;
  document.getElementById("formValidation").checked = state.form.validation;
  document.getElementById("interactiveComponent").value = state.interactive.component;
  document.getElementById("interactiveTone").value = state.interactive.tone;
  document.getElementById("footerTheme").value = state.footer.theme;
  document.getElementById("footerLinks").checked = state.footer.links;
};

document.addEventListener("input", (event) => {
  const target = event.target;
  const demo = target.dataset.demoControl;
  if (!demo) return;

  if (target.id === "gridPattern") state.grid.pattern = target.value;
  if (target.id === "buttonVariant") state.button.variant = target.value;
  if (target.id === "buttonSize") state.button.size = target.value;
  if (target.id === "buttonOutline") state.button.outline = target.checked;
  if (target.id === "cardTheme") state.card.theme = target.value;
  if (target.id === "cardButton") state.card.button = target.value;
  if (target.id === "cardImage") state.card.image = target.checked;
  if (target.id === "navTheme") state.nav.theme = target.value;
  if (target.id === "paginationActive") state.nav.active = target.value;
  if (target.id === "formMode") state.form.mode = target.value;
  if (target.id === "formValidation") state.form.validation = target.checked;
  if (target.id === "interactiveComponent") state.interactive.component = target.value;
  if (target.id === "interactiveTone") state.interactive.tone = target.value;
  if (target.id === "footerTheme") state.footer.theme = target.value;
  if (target.id === "footerLinks") state.footer.links = target.checked;

  renderAll();
});

document.addEventListener("click", async (event) => {
  const copyId = event.target.dataset.copy;
  const resetId = event.target.dataset.reset;

  if (copyId) {
    const text = document.getElementById(copyId).textContent;
    await navigator.clipboard.writeText(text);
    showToast();
  }

  if (resetId) {
    resetDemo(resetId);
  }
});

document.addEventListener("submit", (event) => {
  event.preventDefault();
});

syncControls();
renderAll();
