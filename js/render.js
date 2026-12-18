/* =====================================================================
   render.js — Genera el HTML de cada "archivo" del CV.
   Cada vista se arma con filas (.ln) que reciben un número de línea
   automático por CSS (counter). La "sintaxis" es decorativa y tenue:
   el contenido real (roles, fechas, empresas) siempre tiene más peso
   visual para que un recruiter lo escanee rápido.
   ===================================================================== */

window.Render = (function () {
  const { profile, contact, experience, projects, stack, education } = window.CV;

  /* ---------- helpers ---------- */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Una línea del editor. `cls` permite variantes (ej: "ln-block" para cards).
  // El contenido va envuelto en .lc para que ocupe una sola celda de la grilla.
  const row = (html = "", cls = "") => `<div class="ln ${cls}"><div class="lc">${html}</div></div>`;
  const blank = () => row("");
  const comment = (txt) => row(`<span class="tk-comment">${txt}</span>`);

  const tag = (name, tip) =>
    `<span class="tag" tabindex="0"${tip ? ` data-tip="${esc(tip)}"` : ""}>${esc(name)}</span>`;

  const extLink = (url, label) =>
    `<a class="link" href="${esc(url)}" target="_blank" rel="noopener">${esc(label || url)} <span aria-hidden="true">↗</span></a>`;

  const isPlaceholder = (url) => !url || /TU-USUARIO/i.test(url);

  /* ---------- README.md ---------- */
  function readme() {
    const langs = profile.languages.map((l) => `${l.name} <span class="muted">(${l.level})</span>`).join(" · ");

    const highlights = profile.highlights
      .map(
        (h) => `
        <div class="hl card">
          <div class="hl-icon" aria-hidden="true">${esc(h.icon)}</div>
          <div>
            <div class="hl-title">${esc(h.title)}</div>
            <div class="hl-text">${esc(h.text)}</div>
          </div>
        </div>`
      )
      .join("");

    // Mini resumen de experiencia: los 4 puestos en una tabla clickeable
    const xpSummary = experience
      .map(
        (x) => `
        <button class="xs-row" data-open="experiencia" style="--accent: var(--${x.accent})">
          <span class="xs-role">${esc(x.role)}</span>
          <span class="xs-company">${esc(x.company)}</span>
          <span class="xs-date">${x.current ? '<span class="dot-live"></span>' : ""}${esc(x.period)}</span>
        </button>`
      )
      .join("");

    return [
      comment("&lt;!-- 👋 Hola! Este CV funciona como un editor de código. Navegá con el explorador o probá la terminal. --&gt;"),
      blank(),
      row(`<h1 class="hero-name"><span class="md-mark">#</span> <span id="typed" aria-label="${esc(profile.name)}"></span><span class="caret" aria-hidden="true"></span></h1>`),
      row(`<p class="hero-alias"><span class="tk-comment">// aka</span> <strong>${esc(profile.alias)}</strong></p>`),
      row(`<p class="hero-role">${esc(profile.role)} <span class="sep">|</span> ${esc(profile.focus)}</p>`),
      row(`<p class="hero-sub">${esc(profile.studies)}</p>`),
      blank(),
      row(`
        <ul class="facts">
          <li><span class="fact-k">📍</span> ${esc(profile.location)}</li>
          <li><span class="fact-k">🗣</span> ${langs}</li>
          <li class="fact-status"><span class="dot-live"></span> ${esc(profile.status)}</li>
        </ul>`),
      blank(),
      row(`
        <div class="actions">
          <button class="btn btn-primary" data-action="open" data-target="experiencia">▶ Ver experiencia</button>
          <button class="btn" data-action="pdf">⤓ Descargar CV (PDF)</button>
          <button class="btn" data-action="copy-email">⧉ Copiar email</button>
        </div>`),
      blank(),
      row(`<h2 class="md-h2"><span class="md-mark">##</span> Sobre mí</h2>`),
      row(`<p class="prose">${esc(profile.about)}</p>`),
      blank(),
      row(`<h2 class="md-h2"><span class="md-mark">##</span> En qué te puedo ayudar</h2>`),
      row(`<div class="hl-grid">${highlights}</div>`, "ln-block"),
      blank(),
      row(`<h2 class="md-h2"><span class="md-mark">##</span> Experiencia en 10 segundos</h2>`),
      row(`<div class="xs">${xpSummary}</div>`, "ln-block"),
      blank(),
      comment("&lt;!-- Tip: escribí <kbd>help</kbd> en la terminal de abajo ⌄ --&gt;"),
    ].join("");
  }

  /* ---------- experiencia.json ---------- */
  function experiencia() {
    const cards = experience
      .map((x, i) => {
        const company = x.url
          ? `${esc(x.company)} <span class="muted">·</span> ${extLink(x.url, x.urlLabel)}`
          : esc(x.company);
        const badge = x.current
          ? `<span class="badge badge-live"><span class="dot-live"></span>Actual</span>`
          : "";
        return (
          row(`<span class="tk-punct">{</span> <span class="tk-comment">// ${i + 1} de ${experience.length} · ${esc(x.type)}</span>`) +
          row(
            `
          <article class="xp card" style="--accent: var(--${x.accent})">
            <header class="xp-head">
              <div>
                <h3 class="xp-role">${esc(x.role)}</h3>
                <div class="xp-company">${company}</div>
              </div>
              <div class="xp-meta">
                ${badge}
                <div class="xp-date">${esc(x.period)}</div>
                ${x.periodExtra ? `<div class="xp-date-extra">${esc(x.periodExtra)}</div>` : ""}
              </div>
            </header>
            <ul class="xp-list">${x.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
            <div class="tags">${x.tags.map((t) => tag(t)).join("")}</div>
          </article>`,
            "ln-block ln-indent"
          ) +
          row(`<span class="tk-punct">}${i < experience.length - 1 ? "," : ""}</span>`)
        );
      })
      .join("");

    return [
      comment("// experiencia.json — ordenada de la más reciente a la más antigua"),
      row(`<span class="tk-punct">[</span>`),
      cards,
      row(`<span class="tk-punct">]</span>`),
    ].join("");
  }

  /* ---------- proyectos.ts ---------- */
  function proyectos() {
    const statusLabel = { live: "En producción", ongoing: "En curso" };
    const cards = projects
      .map(
        (p) => `
        <article class="pj card" style="--accent: var(--${p.accent})" tabindex="0">
          <div class="pj-top">
            <span class="pj-kind">${esc(p.kind)}</span>
            <span class="badge ${p.status === "live" ? "badge-live" : "badge-wip"}">
              ${p.status === "live" ? '<span class="dot-live"></span>' : ""}${statusLabel[p.status] || ""}
            </span>
          </div>
          <h3 class="pj-name">${esc(p.name)}</h3>
          <p class="pj-desc">${esc(p.description)}</p>
          <div class="tags">${p.tags.map((t) => tag(t)).join("")}</div>
          ${p.url ? `<div class="pj-link">${extLink(p.url, p.urlLabel)}</div>` : ""}
        </article>`
      )
      .join("");

    return [
      row(`<span class="tk-kw">import</span> <span class="tk-kw">type</span> <span class="tk-punct">{</span> <span class="tk-type">Project</span> <span class="tk-punct">}</span> <span class="tk-kw">from</span> <span class="tk-str">"./facu"</span><span class="tk-punct">;</span>`),
      blank(),
      comment("// Proyectos reales en los que trabajé — pasá el mouse por las cards"),
      row(`<span class="tk-kw">export const</span> <span class="tk-var">proyectos</span><span class="tk-punct">:</span> <span class="tk-type">Project</span><span class="tk-punct">[] = [</span>`),
      row(`<div class="pj-grid">${cards}</div>`, "ln-block ln-indent"),
      row(`<span class="tk-punct">];</span>`),
    ].join("");
  }

  /* ---------- stack.config.js ---------- */
  function stackView() {
    const groups = stack
      .map(
        (g, i) =>
          row(`<span class="tk-prop">${esc(g.key)}</span><span class="tk-punct">:</span> <span class="tk-comment">// ${esc(g.label)}</span>`, "ln-indent") +
          row(`<div class="tags tags-lg">${g.items.map((it) => tag(it.name, it.tip)).join("")}</div>`, "ln-block ln-indent2") +
          (i < stack.length - 1 ? blank() : "")
      )
      .join("");

    return [
      comment("// stack.config.js — herramientas que uso en el día a día"),
      comment("// (pasá el mouse o tocá un tag para ver cómo lo uso)"),
      blank(),
      row(`<span class="tk-kw">export default</span> <span class="tk-punct">{</span>`),
      groups,
      row(`<span class="tk-punct">};</span>`),
    ].join("");
  }

  /* ---------- educacion.md ---------- */
  function educacion() {
    const items = education
      .map(
        (e) =>
          row(
            `
          <article class="edu card" style="--accent: var(--${e.current ? "cyan" : "violet"})">
            <div class="edu-icon" aria-hidden="true">🎓</div>
            <div class="edu-body">
              <h3 class="edu-title">${esc(e.title)}</h3>
              <div class="edu-inst">${esc(e.institution)}</div>
            </div>
            <span class="badge ${e.current ? "badge-live" : "badge-done"}">
              ${e.current ? '<span class="dot-live"></span>' : ""}${esc(e.period)}
            </span>
          </article>`,
            "ln-block"
          )
      )
      .join(blank());

    return [
      row(`<h1 class="md-h1"><span class="md-mark">#</span> Educación</h1>`),
      blank(),
      items,
      blank(),
      row(`<p class="prose muted">Formación continua en desarrollo web, automatización y herramientas de IA aplicadas al desarrollo.</p>`),
    ].join("");
  }

  /* ---------- contacto.sh ---------- */
  function contacto() {
    const links = [
      { k: "EMAIL", v: contact.email, href: `mailto:${contact.email}`, action: "copy-email", btn: "⧉ Copiar" },
      { k: "LINKEDIN", v: contact.linkedin, href: contact.linkedin, btn: "Abrir ↗" },
      { k: "GITHUB", v: contact.github, href: contact.github, btn: "Abrir ↗" },
      { k: "WHATSAPP", v: contact.whatsapp, href: contact.whatsapp, btn: "Abrir ↗" },
    ].filter((l) => l.v && !isPlaceholder(l.v));

    const rows = links
      .map((l) =>
        row(
          `<div class="env">
            <span class="env-k">${l.k}</span><span class="tk-punct">=</span><a class="env-v tk-str" href="${esc(l.href)}" ${
            l.action ? "" : 'target="_blank" rel="noopener"'
          }>"${esc(l.v.replace(/^https?:\/\/(www\.)?/, ""))}"</a>
            ${
              l.action
                ? `<button class="btn btn-sm" data-action="${l.action}">${l.btn}</button>`
                : `<a class="btn btn-sm" href="${esc(l.href)}" target="_blank" rel="noopener">${l.btn}</a>`
            }
          </div>`
        )
      )
      .join("");

    return [
      row(`<span class="tk-comment">#!/usr/bin/env bash</span>`),
      comment("# contacto.sh — ¿Hablamos? Respondo rápido 👇"),
      blank(),
      rows,
      blank(),
      row(`<span class="tk-fn">echo</span> <span class="tk-str">"📍 ${esc(profile.locationLong)}"</span>`),
      row(`<span class="tk-fn">echo</span> <span class="tk-str">"🟢 Status: ${esc(profile.status)}"</span>`),
      blank(),
      row(`
        <div class="actions">
          <a class="btn btn-primary" href="mailto:${esc(contact.email)}">✉ Enviar email</a>
          <button class="btn" data-action="copy-email">⧉ Copiar email</button>
          <button class="btn" data-action="pdf">⤓ Descargar CV (PDF)</button>
        </div>`),
    ].join("");
  }

  /* ---------- Versión imprimible (para "Guardar como PDF") ---------- */
  function printView() {
    const c = contact;
    const contactLine = [c.email, !isPlaceholder(c.linkedin) && c.linkedin, !isPlaceholder(c.github) && c.github, c.whatsapp]
      .filter(Boolean)
      .map((v) => esc(v.replace(/^https?:\/\/(www\.)?/, "")))
      .join(" · ");

    return `
      <header class="p-head">
        <h1>${esc(profile.name)}</h1>
        <p class="p-role">${esc(profile.role)} | ${esc(profile.focus)} | ${esc(profile.studies)}</p>
        <p class="p-contact">${esc(profile.locationLong)} · ${profile.languages.map((l) => `${l.name} (${l.level})`).join(", ")}</p>
        <p class="p-contact">${contactLine}</p>
      </header>
      <section><h2>Perfil</h2><p>${esc(profile.about)}</p></section>
      <section><h2>Experiencia</h2>
        ${experience
          .map(
            (x) => `<div class="p-item">
              <div class="p-row"><strong>${esc(x.role)}</strong> — ${esc(x.company)}${x.urlLabel ? ` (${esc(x.urlLabel)})` : ""}
              <span class="p-date">${esc(x.period)}${x.periodExtra ? ` · ${esc(x.periodExtra)}` : ""}</span></div>
              <ul>${x.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`
          )
          .join("")}
      </section>
      <section><h2>Proyectos</h2>
        ${projects
          .map((p) => `<div class="p-item"><strong>${esc(p.name)}</strong> — ${esc(p.description)}</div>`)
          .join("")}
      </section>
      <section><h2>Stack técnico</h2>
        ${stack.map((g) => `<p><strong>${esc(g.label)}:</strong> ${g.items.map((i) => esc(i.name)).join(", ")}.</p>`).join("")}
      </section>
      <section><h2>Educación</h2>
        ${education
          .map((e) => `<div class="p-row"><span><strong>${esc(e.title)}</strong> — ${esc(e.institution)}</span><span class="p-date">${esc(e.period)}</span></div>`)
          .join("")}
      </section>`;
  }

  return {
    readme,
    experiencia,
    proyectos,
    stack: stackView,
    educacion,
    contacto,
    printView,
    esc,
  };
})();
