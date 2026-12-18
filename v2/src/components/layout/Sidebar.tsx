import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, FolderOpen, X } from "lucide-react";
import { FILES, fileById } from "../../data/files";
import { profile } from "../../data/cv";
import { useIDE } from "../../context/IDEContext";
import { useIsMobile } from "../../hooks/useMediaQuery";
import { Button, LiveDot, cx } from "../ui/primitives";
import { Avatar } from "../ui/Avatar";

/* Sección colapsable estilo VS Code ("OPEN EDITORS", "CV-FACU-MERKIN"…) */
function Collapsible({ title, defaultOpen = true, children }: { title: ReactNode; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-1 px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-fg-2 hover:bg-hover"
        aria-expanded={open}
      >
        <ChevronRight className={cx("size-3.5 transition-transform duration-200", open && "rotate-90")} />
        {title}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Contenido del explorador (compartido entre desktop y drawer mobile). */
function ExplorerContent({ onClose }: { onClose?: () => void }) {
  const { tabs, active, openFile, closeTab } = useIDE();
  const [srcOpen, setSrcOpen] = useState(true);

  return (
    <div className="flex h-full flex-col font-mono text-[13px]">
      <div className="flex h-10 shrink-0 items-center justify-between px-4 text-[11px] tracking-[0.12em] text-muted">
        EXPLORER
        {onClose && (
          <button onClick={onClose} className="grid size-7 place-items-center rounded-md hover:bg-hover hover:text-fg" aria-label="Cerrar explorador">
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {/* Pestañas abiertas */}
        <Collapsible title="Open editors" defaultOpen={false}>
          <ul className="py-1">
            {tabs.map((id) => {
              const f = fileById(id);
              return (
                <li key={id} className="group flex items-center">
                  <button
                    onClick={() => openFile(id)}
                    className={cx("flex flex-1 items-center gap-2 py-1 pl-7 pr-2 text-left hover:bg-hover", id === active ? "text-fg" : "text-muted")}
                  >
                    <f.icon className={cx("size-4 shrink-0", f.color)} />
                    <span className="truncate">{f.name}</span>
                  </button>
                  {tabs.length > 1 && (
                    <button
                      onClick={() => closeTab(id)}
                      className="mr-2 grid size-5 place-items-center rounded text-faint opacity-0 hover:bg-hover hover:text-fg group-hover:opacity-100"
                      aria-label={`Cerrar ${f.name}`}
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </Collapsible>

        {/* Árbol del proyecto */}
        <Collapsible title="cv-facu-merkin">
          <button
            onClick={() => setSrcOpen((o) => !o)}
            className="flex w-full items-center gap-1.5 py-1 pl-4 pr-2 text-fg-2 hover:bg-hover"
            aria-expanded={srcOpen}
          >
            <ChevronRight className={cx("size-3.5 text-muted transition-transform duration-200", srcOpen && "rotate-90")} />
            <FolderOpen className="size-4 text-amber" />
            src
          </button>
          <AnimatePresence initial={false}>
            {srcOpen && (
              <motion.ul
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: 0.2 }}
                className="relative overflow-hidden pb-2"
              >
                {/* Guía vertical de indentación */}
                <span className="absolute bottom-2 left-[22px] top-0 w-px bg-line-soft" />
                {FILES.map((f) => {
                  const isActive = f.id === active;
                  return (
                    <li key={f.id}>
                      <button
                        onClick={() => openFile(f.id)}
                        title={f.title}
                        className={cx(
                          "relative flex w-full items-center gap-2 py-[5px] pl-10 pr-3 text-left transition-colors md:py-1",
                          isActive ? "bg-cyan/10 text-fg" : "text-fg-2 hover:bg-hover"
                        )}
                      >
                        {isActive && <motion.span layoutId="tree-active" className="absolute inset-y-0 left-0 w-0.5 bg-cyan" />}
                        <f.icon className={cx("size-4 shrink-0", f.color)} />
                        <span className="flex-1 truncate">{f.name}</span>
                        <span className="font-sans text-[11px] text-faint">{f.title}</span>
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            )}
          </AnimatePresence>
        </Collapsible>
      </div>

      {/* Card de estado */}
      <div className="m-3 shrink-0 rounded-xl border border-line bg-bg p-3.5 font-sans">
        <div className="flex items-center gap-3">
          <Avatar size={40} />
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold text-fg">{profile.alias}</div>
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-emerald">
              <LiveDot /> {profile.status}
            </div>
          </div>
        </div>
        <p className="mb-3 mt-2.5 text-[12.5px] leading-snug text-muted">
          {profile.role} · Automatizaciones · Soporte IT
        </p>
        <Button variant="primary" size="sm" className="w-full" onClick={() => openFile("contacto")}>
          Contactar
        </Button>
      </div>
    </div>
  );
}

/** Sidebar: columna animada en desktop / drawer en mobile. */
export function Sidebar() {
  const { sidebarVisible, drawerOpen, setDrawerOpen } = useIDE();
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px]"
            />
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={{ left: 0.4, right: 0 }}
              onDragEnd={(_, info) => info.offset.x < -80 && setDrawerOpen(false)}
              className="fixed inset-y-0 left-0 z-50 w-[min(85vw,320px)] border-r border-line bg-panel shadow-2xl shadow-black/60"
              aria-label="Explorador de archivos"
            >
              <ExplorerContent onClose={() => setDrawerOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence initial={false}>
      {sidebarVisible && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 260, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
          className="shrink-0 overflow-hidden border-r border-line bg-panel"
          aria-label="Explorador de archivos"
        >
          <div className="h-full w-[260px]">
            <ExplorerContent />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
