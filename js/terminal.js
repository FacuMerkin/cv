/* =====================================================================
   terminal.js — Terminal interactiva del panel inferior.
   - Comandos: help, whoami, skills, experience, education, contact,
     open <archivo>, ls, pdf, clear (+ un easter egg).
   - Historial con ↑ / ↓ y autocompletado con Tab.
   - Chips clickeables para quien no quiera tipear.
   ===================================================================== */

window.Terminal = (function () {
  const { profile, contact, experience, stack, education } = window.CV;
  const esc = window.Render.esc;

  let out, input, api;
  const history = [];
  let hIndex = -1;

  /* ---------- salida ---------- */
  function print(html, cls = "") {
    const line = document.createElement("div");
    line.className = `t-line ${cls}`;
    line.innerHTML = html;
    out.appendChild(line);
    out.scrollTop = out.scrollHeight;
  }

  const promptHtml = (cmd) =>
    `<span class="t-prompt">facu@cv</span><span class="t-dim">:</span><span class="t-path">~</span><span class="t-dim">$</span> ${esc(cmd)}`;

  /* ---------- comandos ---------- */
  const commands = {
    help: {
      desc: "Muestra los comandos disponibles",
      run() {
        const rows = Object.entries(commands)
          .filter(([, c]) => !c.hidden)
          .map(([name, c]) => `<span class="t-cmd">${name.padEnd(12, " ")}</span><span class="t-dim">${c.desc}</span>`)
          .join("\n");
        print(`<pre>${rows}</pre>`);
        print(`<span class="t-dim">Tip: usá <kbd>Tab</kbd> para autocompletar y <kbd>↑</kbd> <kbd>↓</kbd> para el historial.</span>`);
      },
    },

    whoami: {
      desc: "Resumen rápido sobre mí",
      run() {
        print(`<span class="t-strong">${esc(profile.name)}</span> <span class="t-dim">(${esc(profile.alias)})</span>`);
        print(`${esc(profile.role)} · ${esc(profile.focus)}`);
        print(`<span class="t-dim">${esc(profile.studies)}</span>`);
        print(`📍 ${esc(profile.location)}  ·  🗣 ${profile.languages.map((l) => `${l.name} (${l.level})`).join(", ")}`);
        print(`<span class="t-ok">● ${esc(profile.status)}</span>`);
      },
    },

    skills: {
      desc: "Lista el stack técnico",
      run() {
        stack.forEach((g) => {
          print(`<span class="t-key">${esc(g.label)}</span>`);
          print(`  ${g.items.map((i) => `<span class="t-tag">${esc(i.name)}</span>`).join(" ")}`);
        });
      },
    },

    experience: {
      desc: "Experiencia laboral resumida",
      run() {
        experience.forEach((x) => {
          print(
            `<span class="t-date">${esc(x.period.padEnd(19, " "))}</span> <span class="t-strong">${esc(x.role)}</span> <span class="t-dim">@ ${esc(x.company)}</span>`
          );
        });
        print(`<span class="t-dim">→ Detalle completo: </span><button class="t-link" data-open="experiencia">open experiencia.json</button>`);
      },
    },

    education: {
      desc: "Formación académica",
      run() {
        education.forEach((e) =>
          print(`🎓 <span class="t-strong">${esc(e.title)}</span> <span class="t-dim">— ${esc(e.institution)} (${esc(e.period)})</span>`)
        );
      },
    },

    contact: {
      desc: "Muestra mis links y copia el email",
      run() {
        const isPh = (u) => !u || /TU-USUARIO/i.test(u);
        print(`✉  <a class="t-link" href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>`);
        if (!isPh(contact.linkedin)) print(`in <a class="t-link" href="${esc(contact.linkedin)}" target="_blank" rel="noopener">${esc(contact.linkedin)}</a>`);
        if (!isPh(contact.github)) print(`gh <a class="t-link" href="${esc(contact.github)}" target="_blank" rel="noopener">${esc(contact.github)}</a>`);
        if (contact.whatsapp) print(`wa <a class="t-link" href="${esc(contact.whatsapp)}" target="_blank" rel="noopener">${esc(contact.whatsapp)}</a>`);
        api.copyEmail().then((ok) => {
          if (ok) print(`<span class="t-ok">✔ Email copiado al portapapeles</span>`);
        });
      },
    },

    ls: {
      desc: "Lista los archivos del CV",
      run() {
        print(
          window.FILES.map(
            (f) => `<button class="t-link t-file t-file-${f.type}" data-open="${f.id}">${esc(f.name)}</button>`
          ).join("  ")
        );
      },
    },

    open: {
      desc: "Abre un archivo (ej: open proyectos)",
      run(arg) {
        if (!arg) return print(`<span class="t-warn">Uso: open &lt;archivo&gt;</span> <span class="t-dim">— probá: ls</span>`);
        const q = arg.toLowerCase();
        const file = window.FILES.find((f) => f.id === q || f.name.toLowerCase() === q || f.name.toLowerCase().startsWith(q));
        if (!file) return print(`<span class="t-err">open: no existe "${esc(arg)}"</span>`);
        api.openFile(file.id);
        print(`<span class="t-dim">Abriendo ${esc(file.name)}…</span>`);
      },
    },

    pdf: {
      desc: "Descarga el CV en PDF",
      run() {
        print(`<span class="t-dim">Generando CV en PDF…</span>`);
        api.downloadPdf();
      },
    },

    clear: {
      desc: "Limpia la consola",
      run() {
        out.innerHTML = "";
      },
    },

    // Easter egg 🙂
    "sudo": {
      hidden: true,
      run(arg) {
        if (/hire/i.test(arg || "")) {
          print(`<span class="t-ok">[sudo] Permiso concedido ✔</span>`);
          print(`Excelente decisión. Escribime a <a class="t-link" href="mailto:${esc(contact.email)}">${esc(contact.email)}</a> 🚀`);
        } else {
          print(`<span class="t-warn">Nice try 😄 — probá: sudo hire-me</span>`);
        }
      },
    },
  };

  /* ---------- ejecución ---------- */
  function exec(raw) {
    const cmdLine = raw.trim();
    print(promptHtml(cmdLine), "t-echo");
    if (!cmdLine) return;

    history.unshift(cmdLine);
    hIndex = -1;

    const [name, ...rest] = cmdLine.split(/\s+/);
    const cmd = commands[name.toLowerCase()];
    if (cmd) cmd.run(rest.join(" "));
    else print(`<span class="t-err">command not found: ${esc(name)}</span> <span class="t-dim">— escribí <span class="t-cmd">help</span></span>`);
  }

  /* Usado por los chips y botones externos: muestra el comando "tipeado" */
  function run(cmdLine) {
    api.showPanel();
    exec(cmdLine);
  }

  function autocomplete() {
    const val = input.value;
    const parts = val.split(/\s+/);
    if (parts.length === 1) {
      const match = Object.keys(commands).filter((c) => !commands[c].hidden && c.startsWith(parts[0].toLowerCase()));
      if (match.length === 1) input.value = match[0] + " ";
      else if (match.length > 1) print(`<span class="t-dim">${match.join("  ")}</span>`);
    } else if (parts[0] === "open") {
      const q = (parts[1] || "").toLowerCase();
      const match = window.FILES.filter((f) => f.name.toLowerCase().startsWith(q));
      if (match.length === 1) input.value = `open ${match[0].name}`;
      else if (match.length > 1) print(`<span class="t-dim">${match.map((f) => f.name).join("  ")}</span>`);
    }
  }

  function init(options) {
    api = options;
    out = document.getElementById("term-output");
    input = document.getElementById("term-input");

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        exec(input.value);
        input.value = "";
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (hIndex < history.length - 1) input.value = history[++hIndex];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        hIndex = Math.max(hIndex - 1, -1);
        input.value = hIndex === -1 ? "" : history[hIndex];
      } else if (e.key === "Tab") {
        e.preventDefault();
        autocomplete();
      } else if (e.key === "l" && e.ctrlKey) {
        e.preventDefault();
        commands.clear.run();
      }
    });

    // Click en el área de salida → foco en el input (como una terminal real)
    out.addEventListener("click", (e) => {
      if (!e.target.closest("a, button") && !window.getSelection().toString()) input.focus();
    });

    // Chips de sugerencias
    document.querySelectorAll("[data-cmd]").forEach((chip) =>
      chip.addEventListener("click", () => run(chip.dataset.cmd))
    );

    // Mensaje de bienvenida
    print(`<span class="t-dim">CV Terminal v1.0 — escribí</span> <span class="t-cmd">help</span> <span class="t-dim">o tocá un comando de arriba.</span>`);
  }

  return { init, run };
})();
