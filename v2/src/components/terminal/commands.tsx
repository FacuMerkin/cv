import type { ReactNode } from "react";
import { contact, education, experience, isPlaceholder, itSupport, profile, stack } from "../../data/cv";
import { FILES, type FileId } from "../../data/files";

/* =====================================================================
   Registro de comandos de la terminal.
   Cada comando devuelve las líneas a imprimir (ReactNode[]) o "clear".
   ===================================================================== */

export interface CommandCtx {
  openFile: (id: FileId) => void;
  copyEmail: () => Promise<boolean>;
  exportCv: () => void;
  run: (cmd: string) => void; // para links clickeables dentro de la salida
}

export interface Command {
  desc: string;
  hidden?: boolean;
  run: (args: string, ctx: CommandCtx) => ReactNode[] | "clear";
}

/* Helpers de estilo */
const Dim = ({ children }: { children: ReactNode }) => <span className="text-muted">{children}</span>;
const Strong = ({ children }: { children: ReactNode }) => <span className="font-bold text-fg">{children}</span>;
const Ok = ({ children }: { children: ReactNode }) => <span className="text-emerald">{children}</span>;
const CmdLink = ({ cmd, ctx, children }: { cmd: string; ctx: CommandCtx; children?: ReactNode }) => (
  <button onClick={() => ctx.run(cmd)} className="text-cyan underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan">
    {children ?? cmd}
  </button>
);
const ExtLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyan underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan">
    {children}
  </a>
);

export const COMMANDS: Record<string, Command> = {
  help: {
    desc: "Lista los comandos disponibles",
    run: (_, ctx) => [
      <Dim>Comandos disponibles:</Dim>,
      ...Object.entries(COMMANDS)
        .filter(([, c]) => !c.hidden)
        .map(([name, c]) => (
          <span>
            {"  "}
            <CmdLink cmd={name} ctx={ctx}>
              {name}
            </CmdLink>
            {" ".repeat(Math.max(1, 13 - name.length))}
            <Dim>{c.desc}</Dim>
          </span>
        )),
      <Dim>
        Tip: <kbd>Tab</kbd> autocompleta · <kbd>↑</kbd> <kbd>↓</kbd> historial · <kbd>Ctrl</kbd>+<kbd>K</kbd> abre la paleta
      </Dim>,
    ],
  },

  whoami: {
    desc: "Resumen profesional rápido",
    run: () => [
      <span>
        <Strong>{profile.name}</Strong> <Dim>({profile.alias})</Dim>
      </span>,
      <span className="text-cyan">
        {profile.role} · {profile.focus}
      </span>,
      <Dim>{profile.studies}</Dim>,
      <span>
        📍 {profile.location} · 🗣 {profile.languages.map((l) => `${l.name} (${l.level})`).join(", ")}
      </span>,
      <span className="whitespace-normal text-fg-2">{profile.about}</span>,
      <Ok>● {profile.status}</Ok>,
    ],
  },

  experience: {
    desc: "Resumen de puestos",
    run: (_, ctx) => [
      ...experience.map((x) => (
        <span>
          <span className="text-amber">{x.period.padEnd(22, " ")}</span>
          <Strong>{x.role}</Strong> <Dim>@ {x.company}</Dim>
          {x.current && <Ok> ●</Ok>}
        </span>
      )),
      <span>
        <Dim>→ Detalle completo: </Dim>
        <button onClick={() => ctx.openFile("experiencia")} className="text-cyan underline decoration-cyan/40 underline-offset-4">
          open experiencia.json
        </button>
      </span>,
    ],
  },

  skills: {
    desc: "Stack técnico en formato árbol",
    run: () => {
      const width = Math.max(...stack.map((g) => g.key.length)) + 3;
      return [
        <span className="text-amber">stack/</span>,
        ...stack.map((g, i) => {
          const last = i === stack.length - 1;
          return (
            <span>
              <Dim>{last ? "└── " : "├── "}</Dim>
              <span className="text-violet">{(g.key + "/").padEnd(width, " ")}</span>
              {g.items.map((it, j) => (
                <span key={it.name}>
                  {j > 0 && <Dim> · </Dim>}
                  <span className="text-fg-2">{it.name}</span>
                </span>
              ))}
            </span>
          );
        }),
      ];
    },
  },

  soporte: {
    desc: "Servicios de soporte IT (hardware y software)",
    run: (_, ctx) => [
      <span className="text-blue">{itSupport.title}</span>,
      <Dim>{itSupport.pitch}</Dim>,
      ...itSupport.services.map((s, i) => (
        <span>
          <Dim>{i === itSupport.services.length - 1 ? "└── " : "├── "}</Dim>
          {s}
        </span>
      )),
      <span>
        <Dim>→ ¿Tu empresa lo necesita? </Dim>
        <CmdLink cmd="contact" ctx={ctx} />
      </span>,
    ],
  },

  education: {
    desc: "Formación académica",
    run: () =>
      education.map((e) => (
        <span>
          🎓 <Strong>{e.title}</Strong> <Dim>— {e.institution} ({e.period})</Dim>
        </span>
      )),
  },

  contact: {
    desc: "Muestra redes y copia el email",
    run: (_, ctx) => {
      void ctx.copyEmail();
      const lines: ReactNode[] = [
        <span>
          <span className="text-cyan">email    </span>
          <a href={`mailto:${contact.email}`} className="text-fg underline decoration-line underline-offset-4">
            {contact.email}
          </a>
        </span>,
      ];
      if (!isPlaceholder(contact.linkedin))
        lines.push(
          <span>
            <span className="text-cyan">linkedin </span>
            <ExtLink href={contact.linkedin}>{contact.linkedin}</ExtLink>
          </span>
        );
      if (!isPlaceholder(contact.github))
        lines.push(
          <span>
            <span className="text-cyan">github   </span>
            <ExtLink href={contact.github}>{contact.github}</ExtLink>
          </span>
        );
      if (contact.whatsapp)
        lines.push(
          <span>
            <span className="text-cyan">whatsapp </span>
            <ExtLink href={contact.whatsapp}>{contact.whatsapp}</ExtLink>
          </span>
        );
      lines.push(<Ok>✔ Email copiado al portapapeles</Ok>);
      return lines;
    },
  },

  ls: {
    desc: "Lista los archivos del CV",
    run: (_, ctx) => [
      <span className="flex flex-wrap gap-x-4">
        {FILES.map((f) => (
          <button key={f.id} onClick={() => ctx.openFile(f.id)} className={`${f.color} hover:underline`}>
            {f.name}
          </button>
        ))}
      </span>,
    ],
  },

  open: {
    desc: "Abre un archivo (ej: open proyectos)",
    run: (args, ctx) => {
      const q = args.trim().toLowerCase();
      if (!q) return [<span className="text-amber">Uso: open &lt;archivo&gt; — probá: ls</span>];
      const f = FILES.find((x) => x.id === q || x.name.toLowerCase().startsWith(q));
      if (!f) return [<span className="text-rose">open: no existe "{args}"</span>];
      ctx.openFile(f.id);
      return [<Dim>Abriendo {f.name}…</Dim>];
    },
  },

  cv: {
    desc: "Descarga / imprime el CV en PDF",
    run: (_, ctx) => {
      ctx.exportCv();
      return [<Dim>Preparando CV para exportar…</Dim>];
    },
  },

  clear: {
    desc: "Limpia la terminal",
    run: () => "clear",
  },

  // Easter egg 🙂
  sudo: {
    desc: "",
    hidden: true,
    run: (args) =>
      /hire/i.test(args)
        ? [<Ok>[sudo] Permiso concedido ✔</Ok>, <span>Excelente decisión. Escribime a {contact.email} 🚀</span>]
        : [<span className="text-amber">Nice try 😄 — probá: sudo hire-me</span>],
  },
};

export const SUGGESTED = ["help", "whoami", "experience", "skills", "contact", "clear"];
