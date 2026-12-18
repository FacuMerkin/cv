/* =====================================================================
   app.js — Orquesta la interfaz tipo IDE:
   explorador, pestañas, editor, panel de terminal, toasts,
   copiar email, exportar PDF, typing effect y navegación por URL (#hash).
   ===================================================================== */

(function () {
  const { profile, contact, pdfUrl } = window.CV;
  const FILES = window.FILES;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);

  const el = {
    app: $(".app"),
    tree: $("#file-tree"),
    tabs: $("#tabs"),
    crumbs: $("#breadcrumbs"),
    code: $("#code"),
    editor: $("#editor"),
    panel: $("#panel"),
    toast: $("#toast"),
    statusFile: $("#status-file"),
    printRoot: $("#print-root"),
  };

  const state = {
    open: ["readme"], // pestañas abiertas (ids)
    active: "readme",
    typedOnce: false, // el typing effect se reproduce solo la primera vez
  };

  const fileById = (id) => FILES.find((f) => f.id === id);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => window.matchMedia("(max-width: 820px)").matches;

  /* Icono de archivo según extensión (texto coloreado, sin dependencias) */
  const ICONS = { md: "M↓", json: "{}", ts: "TS", js: "JS", sh: "$_" };
  const fileIcon = (type) => `<span class="ficon ficon-${type}" aria-hidden="true">${ICONS[type]}</span>`;

  /* ---------- Explorador ---------- */
  function renderTree() {
    el.tree.innerHTML = FILES.map(
      (f) => `
      <li>
        <button class="tree-item ${f.id === state.active ? "is-active" : ""}" data-open="${f.id}" title="${f.title}">
          ${fileIcon(f.type)}<span class="tree-name">${f.name}</span>
          <span class="tree-hint">${f.title}</span>
        </button>
      </li>`
    ).join("");
  }

  /* ---------- Pestañas ---------- */
  function renderTabs() {
    el.tabs.innerHTML = state.open
      .map((id) => {
        const f = fileById(id);
        const active = id === state.active;
        return `
        <div class="tab ${active ? "is-active" : ""}" role="tab" aria-selected="${active}">
          <button class="tab-open" data-open="${id}">${fileIcon(f.type)}<span>${f.name}</span></button>
          ${state.open.length > 1 ? `<button class="tab-close" data-close="${id}" aria-label="Cerrar ${f.name}">×</button>` : ""}
        </div>`;
      })
      .join("");
    // Mantener visible la pestaña activa en pantallas chicas
    $(".tab.is-active", el.tabs)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  /* ---------- Editor ---------- */
  function renderEditor() {
    const f = fileById(state.active);
    el.code.innerHTML = window.Render[f.id === "stack" ? "stack" : f.id]();
    el.code.dataset.lang = f.type;
    el.crumbs.innerHTML = `<span>cv-facu-merkin</span><span class="crumb-sep">›</span>${fileIcon(f.type)}<span>${f.name}</span>`;
    el.statusFile.textContent = { md: "Markdown", json: "JSON", ts: "TypeScript", js: "JavaScript", sh: "Shell Script" }[f.type];
    el.editor.scrollTop = 0;
    document.title = `${f.name} — ${profile.alias} · CV`;

    // Animación de entrada sutil
    el.code.classList.remove("is-entering");
    void el.code.offsetWidth;
    el.code.classList.add("is-entering");

    if (f.id === "readme") startTyping();
  }

  function openFile(id, { updateHash = true } = {}) {
    if (!fileById(id)) id = "readme";
    if (!state.open.includes(id)) state.open.push(id);
    state.active = id;
    renderTree();
    renderTabs();
    renderEditor();
    if (updateHash) history.replaceState(null, "", `#${id}`);
    closeSidebar();
  }

  function closeTab(id) {
    const idx = state.open.indexOf(id);
    if (idx === -1 || state.open.length === 1) return;
    state.open.splice(idx, 1);
    if (state.active === id) state.active = state.open[Math.max(0, idx - 1)];
    openFile(state.active);
  }

  /* ---------- Typing effect del nombre ---------- */
  function startTyping() {
    const target = $("#typed");
    if (!target) return;
    const text = profile.name;
    if (state.typedOnce || reducedMotion) {
      target.textContent = text;
      return;
    }
    state.typedOnce = true;
    let i = 0;
    const tick = () => {
      // Si el usuario cambió de pestaña mientras tipeaba, cortamos
      if (!document.body.contains(target)) return;
      target.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 55 + Math.random() * 60);
    };
    setTimeout(tick, 350);
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg, kind = "ok") {
    el.toast.innerHTML = `<span class="toast-icon">${kind === "ok" ? "✔" : "ℹ"}</span>${msg}`;
    el.toast.className = `toast is-visible toast-${kind}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("is-visible"), 2600);
  }

  /* ---------- Copiar email (con fallback para navegadores viejos / file://) ---------- */
  async function copyEmail() {
    const text = contact.email;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      ta.remove();
    }
    toast(ok ? `Email copiado: <strong>${text}</strong>` : `Copialo a mano: <strong>${text}</strong>`, ok ? "ok" : "info");
    return ok;
  }

  /* ---------- Exportar PDF ----------
     Si definiste CV.pdfUrl, descarga ese archivo.
     Si no, abre el diálogo de impresión con una versión limpia del CV. */
  function downloadPdf() {
    if (pdfUrl) {
      const a = document.createElement("a");
      a.href = pdfUrl;
      a.download = pdfUrl.split("/").pop();
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast("Descargando CV en PDF…");
    } else {
      toast("Elegí <strong>“Guardar como PDF”</strong> en el diálogo", "info");
      setTimeout(() => window.print(), 400);
    }
  }

  /* ---------- Panel (terminal) ---------- */
  function showPanel() {
    el.app.classList.remove("panel-hidden");
    setTimeout(() => $("#term-input").focus({ preventScroll: true }), 50);
  }
  function togglePanel() {
    if (el.app.classList.toggle("panel-hidden")) return;
    showPanel();
  }

  /* ---------- Sidebar en mobile ---------- */
  function openSidebar() { el.app.classList.add("sidebar-open"); }
  function closeSidebar() { el.app.classList.remove("sidebar-open"); }

  /* ---------- Delegación de eventos (un solo listener global) ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open],[data-close],[data-action]");
    if (!t) return;

    if (t.dataset.close) {
      e.stopPropagation();
      return closeTab(t.dataset.close);
    }
    if (t.dataset.open) return openFile(t.dataset.open);

    switch (t.dataset.action) {
      case "open": return openFile(t.dataset.target);
      case "copy-email": return copyEmail();
      case "pdf": return downloadPdf();
      case "toggle-panel": return togglePanel();
      case "hide-panel": return el.app.classList.add("panel-hidden");
      case "run": return window.Terminal.run("whoami");
      case "menu": return el.app.classList.contains("sidebar-open") ? closeSidebar() : openSidebar();
      case "close-menu": return closeSidebar();
    }
  });

  // Atajos de teclado estilo VS Code
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && (e.key === "`" || e.key === "ñ" || e.key === "Ñ")) {
      e.preventDefault();
      togglePanel();
    }
    if (e.key === "Escape") closeSidebar();
    // Ctrl + 1..6 → abrir archivo N
    if (e.ctrlKey && /^[1-6]$/.test(e.key)) {
      e.preventDefault();
      openFile(FILES[+e.key - 1].id);
    }
  });

  // Navegación con atrás/adelante o links compartidos (#proyectos)
  window.addEventListener("hashchange", () => openFile(location.hash.slice(1), { updateHash: false }));

  /* ---------- Init ---------- */
  el.printRoot.innerHTML = window.Render.printView();
  if (isMobile()) el.app.classList.add("panel-hidden"); // en celulares la terminal arranca cerrada

  window.Terminal.init({ openFile, copyEmail, downloadPdf, showPanel, toast });

  const initial = location.hash.slice(1);
  openFile(fileById(initial) ? initial : "readme", { updateHash: false });
})();
