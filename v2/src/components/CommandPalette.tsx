import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Copy, CornerDownLeft, Download, Mail, PanelLeft, Search, SquareTerminal, type LucideIcon } from "lucide-react";
import { FILES } from "../data/files";
import { contact, isPlaceholder } from "../data/cv";
import { useIDE } from "../context/IDEContext";
import { COMMANDS } from "./terminal/commands";
import { GithubIcon, LinkedinIcon, cx } from "./ui/primitives";

interface PaletteItem {
  id: string;
  group: "Archivos" | "Acciones" | "Terminal" | "Links";
  label: string;
  hint?: string;
  icon: ReactNode;
  keywords?: string;
  run: () => void;
}

const icon = (I: LucideIcon, cls = "text-muted") => <I className={cx("size-4", cls)} />;

/** Buscador flotante estilo VS Code (Ctrl+K / Cmd+K). */
export function CommandPalette() {
  const ide = useIDE();
  const { paletteOpen, setPaletteOpen } = ide;
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const list: PaletteItem[] = [
      ...FILES.map((f) => ({
        id: `file-${f.id}`,
        group: "Archivos" as const,
        label: f.name,
        hint: f.title,
        icon: <f.icon className={cx("size-4", f.color)} />,
        keywords: f.title,
        run: () => ide.openFile(f.id),
      })),
      { id: "copy", group: "Acciones", label: "Copiar email", hint: contact.email, icon: icon(Copy, "text-emerald"), keywords: "mail correo", run: () => void ide.copyEmail() },
      { id: "cv", group: "Acciones", label: "Descargar / imprimir CV (PDF)", icon: icon(Download, "text-emerald"), keywords: "export pdf resume", run: ide.exportCv },
      { id: "mail", group: "Acciones", label: "Enviar email", hint: contact.email, icon: icon(Mail, "text-emerald"), keywords: "contacto", run: () => (window.location.href = `mailto:${contact.email}`) },
      { id: "term", group: "Acciones", label: "Mostrar / ocultar terminal", hint: "Ctrl+`", icon: icon(SquareTerminal), run: ide.toggleTerminal },
      { id: "side", group: "Acciones", label: "Mostrar / ocultar explorador", hint: "Ctrl+B", icon: icon(PanelLeft), run: ide.toggleSidebar },
      ...Object.entries(COMMANDS)
        .filter(([, c]) => !c.hidden && c.desc)
        .filter(([name]) => name !== "open")
        .map(([name, c]) => ({
          id: `cmd-${name}`,
          group: "Terminal" as const,
          label: `> ${name}`,
          hint: c.desc,
          icon: icon(ChevronRight, "text-cyan"),
          keywords: c.desc,
          run: () => ide.runCommand(name),
        })),
    ];
    if (!isPlaceholder(contact.linkedin))
      list.push({ id: "li", group: "Links", label: "Abrir LinkedIn", icon: <LinkedinIcon className="size-4 text-blue" />, run: () => window.open(contact.linkedin, "_blank", "noopener") });
    if (!isPlaceholder(contact.github))
      list.push({ id: "gh", group: "Links", label: "Abrir GitHub", icon: <GithubIcon className="size-4 text-fg" />, run: () => window.open(contact.github, "_blank", "noopener") });
    return list;
  }, [ide]);

  // Filtro simple: todas las palabras de la búsqueda deben aparecer
  const filtered = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return items;
    return items.filter((it) => {
      const hay = `${it.label} ${it.hint ?? ""} ${it.keywords ?? ""} ${it.group}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [items, query]);

  useEffect(() => setIndex(0), [query]);
  useEffect(() => {
    if (paletteOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [paletteOpen]);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const choose = (it?: PaletteItem) => {
    if (!it) return;
    setPaletteOpen(false);
    it.run();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (i + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (i - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(filtered[index]);
    } else if (e.key === "Escape") {
      setPaletteOpen(false);
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && setPaletteOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 500, damping: 36 }}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-black/60"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="size-4 shrink-0 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscá una sección o acción…"
                className="h-12 min-w-0 flex-1 bg-transparent font-mono text-sm text-fg outline-none placeholder:text-faint"
                aria-label="Buscar"
              />
              <kbd className="hidden sm:inline">Esc</kbd>
            </div>

            <div ref={listRef} className="max-h-[min(60vh,420px)] overflow-y-auto p-1.5" role="listbox">
              {filtered.length === 0 && <div className="px-3 py-8 text-center font-mono text-sm text-muted">Sin resultados para "{query}"</div>}
              {filtered.map((it, i) => {
                const header = it.group !== lastGroup ? it.group : null;
                lastGroup = it.group;
                const selected = i === index;
                return (
                  <div key={it.id}>
                    {header && <div className="px-3 pb-1 pt-2.5 font-mono text-[10.5px] uppercase tracking-wider text-faint">{header}</div>}
                    <button
                      data-idx={i}
                      role="option"
                      aria-selected={selected}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => choose(it)}
                      className={cx(
                        "relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm",
                        selected ? "text-fg" : "text-fg-2"
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="palette-selection"
                          className="absolute inset-0 rounded-lg bg-cyan/10 ring-1 ring-cyan/25"
                          transition={{ type: "spring", stiffness: 600, damping: 45 }}
                        />
                      )}
                      <span className="relative shrink-0">{it.icon}</span>
                      <span className="relative truncate font-mono">{it.label}</span>
                      {it.hint && <span className="relative ml-auto hidden truncate pl-3 text-xs text-muted sm:block">{it.hint}</span>}
                      {selected && <CornerDownLeft className="relative size-3.5 shrink-0 text-muted sm:ml-2" />}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-4 border-t border-line px-4 py-2 font-mono text-[11px] text-faint">
              <span>
                <kbd>↑</kbd> <kbd>↓</kbd> navegar
              </span>
              <span>
                <kbd>Enter</kbd> abrir
              </span>
              <span className="ml-auto">
                <kbd>Ctrl</kbd>+<kbd>K</kbd>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
