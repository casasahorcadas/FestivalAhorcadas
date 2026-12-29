/* =====================================================================
   menu.js — Botón de menú (tres barritas) para todas las páginas
   Las Casas Ahorcadas · Festival Internacional de Novela Negra

   Uso: en cada página, en lugar del bloque «Botón volver a inicio»,
   poner antes de </body>:
       <script src="menu.js"></script>

   Para cambiar las opciones del menú, edita solo la lista MENU.
   ===================================================================== */
(function () {
  const MENU = [
    { texto: "Inicio", url: "index.html" },
    { texto: "Programa", url: "programa.html" },
    { texto: "Autores", url: "autores.html" },
    { texto: "Festival 2027", sub: [
        { texto: "Presentación", url: "Festival.html" },
        { texto: "Viernes 12", url: "Viernes12.html" },
        { texto: "Martes 16", url: "Martes.html" },
        { texto: "Miércoles 17", url: "Miercoles.html" },
        { texto: "Jueves 18", url: "Jueves.html" },
        { texto: "Viernes 19", url: "Viernes.html" },
        { texto: "Sábado 20", url: "Sabado.html" },
    ]},
    
    { texto: "Prensa", url: "prensa.html" },
    { texto: "Premios", sub: [
        { texto: "Tormo Negro", url: "Tormo.html" },
        { texto: "Bevilacqua", url: "Bevilacqua.html" },
    ]},
    { texto: "Histórico", url: "anteriores.html" },
  ];

  const css = `
  .lca-menu-btn{position:fixed;top:20px;right:20px;z-index:50;width:64px;height:64px;border:0;border-radius:9999px;
    background:#dc2626;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;
    box-shadow:0 10px 15px rgba(0,0,0,.35);transition:background .2s}
  .lca-menu-btn:hover{background:#b91c1c}
  @media (min-width:768px){.lca-menu-btn{top:128px}}
  .lca-menu-btn svg{width:32px;height:32px}
  .lca-menu-panel{position:fixed;top:94px;right:20px;z-index:50;width:250px;max-height:calc(100vh - 110px);overflow-y:auto;
    background:#000;border:1px solid #333;border-radius:10px;box-shadow:0 14px 30px rgba(0,0,0,.6);
    padding:8px 0;font-family:'Special Elite',serif;display:none}
  @media (min-width:768px){.lca-menu-panel{top:202px}}
  .lca-menu-panel.abierto{display:block}
  .lca-menu-panel a,.lca-menu-panel button{display:flex;justify-content:space-between;align-items:center;width:100%;
    padding:10px 18px;color:#fff;text-decoration:none;font:inherit;font-size:1.05rem;background:none;border:0;
    text-align:left;cursor:pointer}
  .lca-menu-panel a:hover,.lca-menu-panel button:hover{background:#e50914}
  .lca-menu-panel a.actual{color:#e50914}
  .lca-menu-panel a.actual:hover{color:#fff}
  .lca-menu-sub{display:none;background:#1a1a1a}
  .lca-menu-sub.abierto{display:block}
  .lca-menu-sub a{padding-left:34px;font-size:.95rem}
  .lca-menu-flecha{font-size:.7rem;transition:transform .2s}
  .abierto>.lca-menu-flecha,.lca-menu-flecha.girada{transform:rotate(180deg)}
  .lca-menu-sep{border-top:1px solid #333;margin:6px 0}
  `;
  const estilo = document.createElement("style");
  estilo.textContent = css;
  document.head.appendChild(estilo);

  const paginaActual = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const esActual = url => url.toLowerCase() === paginaActual;

  /* Botón con las tres barritas */
  const boton = document.createElement("button");
  boton.className = "lca-menu-btn";
  boton.setAttribute("aria-label", "Abrir menú");
  boton.setAttribute("aria-expanded", "false");
  boton.title = "Menú";
  const BARRAS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  const CRUZ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  boton.innerHTML = BARRAS;

  /* Panel desplegable */
  const panel = document.createElement("nav");
  panel.className = "lca-menu-panel";
  panel.setAttribute("aria-label", "Menú principal");

  MENU.forEach(op => {
    if (op.sub) {
      const titulo = document.createElement("button");
      titulo.type = "button";
      titulo.innerHTML = `${op.texto} <span class="lca-menu-flecha">▼</span>`;
      const sub = document.createElement("div");
      sub.className = "lca-menu-sub";
      op.sub.forEach(s => {
        const a = document.createElement("a");
        a.href = s.url; a.textContent = s.texto;
        if (esActual(s.url)) { a.className = "actual"; sub.classList.add("abierto"); }
        sub.appendChild(a);
      });
      if (sub.classList.contains("abierto")) titulo.querySelector(".lca-menu-flecha").classList.add("girada");
      titulo.addEventListener("click", e => {
        e.stopPropagation();
        sub.classList.toggle("abierto");
        titulo.querySelector(".lca-menu-flecha").classList.toggle("girada");
      });
      panel.appendChild(titulo);
      panel.appendChild(sub);
    } else {
      const a = document.createElement("a");
      a.href = op.url; a.textContent = op.texto;
      if (esActual(op.url)) a.className = "actual";
      panel.appendChild(a);
    }
  });

  /* Se mantiene la opción de volver a la página anterior */
  if (history.length > 1) {
    const sep = document.createElement("div"); sep.className = "lca-menu-sep";
    const volver = document.createElement("button");
    volver.type = "button"; volver.textContent = "← Volver atrás";
    volver.addEventListener("click", () => history.back());
    panel.appendChild(sep); panel.appendChild(volver);
  }

  function abrir(si) {
    panel.classList.toggle("abierto", si);
    boton.innerHTML = si ? CRUZ : BARRAS;
    boton.setAttribute("aria-expanded", String(si));
    boton.setAttribute("aria-label", si ? "Cerrar menú" : "Abrir menú");
  }
  boton.addEventListener("click", e => { e.stopPropagation(); abrir(!panel.classList.contains("abierto")); });
  panel.addEventListener("click", e => e.stopPropagation());
  document.addEventListener("click", () => abrir(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") abrir(false); });

  function poner() { document.body.appendChild(boton); document.body.appendChild(panel); }
  if (document.body) poner(); else document.addEventListener("DOMContentLoaded", poner);
})();
