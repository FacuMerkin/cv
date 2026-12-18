import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import { fileById } from "../../data/files";
import { useIDE } from "../../context/IDEContext";
import { cx } from "../ui/primitives";

/** Barra de pestañas con indicador animado (layoutId) y cierre suave. */
export function Tabs() {
  const { tabs, active, openFile, closeTab } = useIDE();
  const scroller = useRef<HTMLDivElement>(null);

  // Mantener visible la pestaña activa en pantallas chicas
  useEffect(() => {
    scroller.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }, [active, tabs.length]);

  return (
    <div ref={scroller} role="tablist" className="no-scrollbar flex h-10 shrink-0 overflow-x-auto border-b border-line bg-panel">
      <AnimatePresence initial={false}>
        {tabs.map((id) => {
          const f = fileById(id);
          const isActive = id === active;
          return (
            <motion.div
              key={id}
              data-tab={id}
              layout
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
              className={cx(
                "group relative flex shrink-0 items-center overflow-hidden border-r border-line font-mono text-[13px]",
                isActive ? "bg-bg text-fg" : "text-muted hover:bg-hover/50 hover:text-fg-2"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute inset-x-0 top-0 h-0.5 bg-cyan"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              <button
                role="tab"
                aria-selected={isActive}
                onClick={() => openFile(id)}
                onAuxClick={(e) => e.button === 1 && closeTab(id)} // click del medio cierra, como en VS Code
                className="flex items-center gap-2 whitespace-nowrap py-2 pl-3.5 pr-1.5"
              >
                <f.icon className={cx("size-4", f.color)} />
                {f.name}
              </button>
              {tabs.length > 1 && (
                <button
                  onClick={() => closeTab(id)}
                  aria-label={`Cerrar ${f.name}`}
                  className={cx(
                    "mr-2 grid size-5 place-items-center rounded text-faint transition hover:bg-hover hover:text-fg",
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 max-md:opacity-100"
                  )}
                >
                  <X className="size-3.5" />
                </button>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/** facu-merkin › src › README.md */
export function Breadcrumbs() {
  const { active } = useIDE();
  const f = fileById(active);
  return (
    <div className="flex h-7 shrink-0 items-center gap-1 px-3 font-mono text-xs text-muted sm:px-5">
      <span>facu-merkin</span>
      <ChevronRight className="size-3.5 text-faint" />
      <span>src</span>
      <ChevronRight className="size-3.5 text-faint" />
      <f.icon className={cx("size-3.5", f.color)} />
      <span className="text-fg-2">{f.name}</span>
    </div>
  );
}
