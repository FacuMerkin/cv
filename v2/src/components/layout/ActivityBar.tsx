import { motion } from "framer-motion";
import { Download, Files, FolderKanban, Mail, Search, SquareTerminal, type LucideIcon } from "lucide-react";
import { useIDE } from "../../context/IDEContext";

interface ActItem {
  id: string;
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  active: boolean;
}

/** Columna de íconos a la izquierda (solo desktop). */
export function ActivityBar() {
  const ide = useIDE();

  const top: ActItem[] = [
    { id: "explorer", label: "Explorador (Ctrl+B)", icon: Files, onClick: ide.toggleSidebar, active: ide.sidebarVisible },
    { id: "search", label: "Buscar / Command Palette (Ctrl+K)", icon: Search, onClick: () => ide.setPaletteOpen(true), active: ide.paletteOpen },
    { id: "projects", label: "Proyectos", icon: FolderKanban, onClick: () => ide.openFile("proyectos"), active: ide.active === "proyectos" },
    { id: "contact", label: "Contacto", icon: Mail, onClick: () => ide.openFile("contacto"), active: ide.active === "contacto" },
  ];
  const bottom: ActItem[] = [
    { id: "terminal", label: "Terminal (Ctrl+`)", icon: SquareTerminal, onClick: ide.toggleTerminal, active: ide.terminal !== "closed" },
    { id: "pdf", label: "Exportar CV", icon: Download, onClick: ide.exportCv, active: false },
  ];

  const render = (it: ActItem) => (
    <button
      key={it.id}
      onClick={it.onClick}
      title={it.label}
      aria-label={it.label}
      className={`group relative grid size-12 place-items-center transition-colors ${it.active ? "text-fg" : "text-faint hover:text-fg"}`}
    >
      {it.active && (
        <motion.span
          layoutId={it.id === "terminal" || it.id === "explorer" ? undefined : "activity-indicator"}
          className="absolute inset-y-2 left-0 w-0.5 rounded-r bg-cyan"
        />
      )}
      <it.icon className="size-[22px]" strokeWidth={1.6} />
      {/* Tooltip */}
      <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md border border-line bg-elevated px-2 py-1 font-mono text-[11px] text-fg opacity-0 shadow-lg transition group-hover:opacity-100">
        {it.label}
      </span>
    </button>
  );

  return (
    <nav aria-label="Activity bar" className="hidden w-12 shrink-0 flex-col justify-between border-r border-line-soft bg-bg py-1 md:flex">
      <div className="flex flex-col">{top.map(render)}</div>
      <div className="flex flex-col">{bottom.map(render)}</div>
    </nav>
  );
}
