import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { contact, pdfUrl } from "../data/cv";
import { isFileId, type FileId } from "../data/files";
import { useToast } from "./ToastContext";
import { useIsMobile } from "../hooks/useMediaQuery";

export type TerminalState = "open" | "minimized" | "closed";

interface IDEState {
  tabs: FileId[];
  active: FileId;
  openFile: (id: FileId) => void;
  closeTab: (id: FileId) => void;

  sidebarVisible: boolean; // desktop: mostrar/ocultar el explorador
  toggleSidebar: () => void;
  drawerOpen: boolean; // mobile: explorador como drawer
  setDrawerOpen: (v: boolean) => void;

  terminal: TerminalState;
  setTerminal: (s: TerminalState) => void;
  toggleTerminal: () => void;
  /** Ejecuta un comando en la terminal (la abre si está cerrada). */
  runCommand: (cmd: string) => void;
  pendingCommand: { cmd: string; nonce: number } | null;

  paletteOpen: boolean;
  setPaletteOpen: (v: boolean) => void;

  copyEmail: () => Promise<boolean>;
  exportCv: () => void;
}

const IDEContext = createContext<IDEState | null>(null);

const initialFile = (): FileId => {
  const hash = window.location.hash.slice(1);
  return isFileId(hash) ? hash : "readme";
};

export function IDEProvider({ children }: { children: ReactNode }) {
  const toast = useToast();
  const isMobile = useIsMobile();

  const [tabs, setTabs] = useState<FileId[]>(() => Array.from(new Set<FileId>(["readme", initialFile()])));
  const [active, setActive] = useState<FileId>(initialFile);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  // En mobile la terminal arranca cerrada para priorizar el contenido
  const [terminal, setTerminal] = useState<TerminalState>(() =>
    window.matchMedia("(max-width: 767px)").matches ? "closed" : "open"
  );
  const [pendingCommand, setPending] = useState<{ cmd: string; nonce: number } | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  /* ---------- Archivos / pestañas ---------- */
  const openFile = useCallback((id: FileId) => {
    setTabs((t) => (t.includes(id) ? t : [...t, id]));
    setActive(id);
    setDrawerOpen(false);
    if (window.location.hash.slice(1) !== id) history.replaceState(null, "", `#${id}`);
  }, []);

  const closeTab = useCallback(
    (id: FileId) => {
      if (tabs.length === 1) return; // siempre queda al menos una pestaña
      const idx = tabs.indexOf(id);
      const next = tabs.filter((x) => x !== id);
      setTabs(next);
      if (id === active) {
        const fallback = next[Math.max(0, idx - 1)];
        setActive(fallback);
        history.replaceState(null, "", `#${fallback}`);
      }
    },
    [tabs, active]
  );

  // Links compartidos (#proyectos) y botón atrás/adelante
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.slice(1);
      if (isFileId(h)) openFile(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [openFile]);

  /* ---------- Terminal ---------- */
  const toggleTerminal = useCallback(() => setTerminal((s) => (s === "open" ? "closed" : "open")), []);
  const runCommand = useCallback((cmd: string) => {
    setTerminal("open");
    setPending({ cmd, nonce: Date.now() + Math.random() });
  }, []);

  /* ---------- Acciones ---------- */
  const copyEmail = useCallback(async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(contact.email);
      ok = true;
    } catch {
      // Fallback para contextos sin Clipboard API
      const ta = document.createElement("textarea");
      ta.value = contact.email;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    toast(
      ok ? (
        <>
          Email copiado: <strong className="font-mono text-emerald">{contact.email}</strong>
        </>
      ) : (
        <>
          Copialo a mano: <strong className="font-mono">{contact.email}</strong>
        </>
      ),
      ok ? "success" : "info"
    );
    return ok;
  }, [toast]);

  const exportCv = useCallback(() => {
    if (pdfUrl) {
      const a = document.createElement("a");
      a.href = pdfUrl;
      a.download = pdfUrl.split("/").pop() ?? "CV.pdf";
      a.click();
      toast("Descargando CV en PDF…");
      return;
    }
    toast(
      <>
        Elegí <strong>“Guardar como PDF”</strong> en el diálogo de impresión
      </>,
      "info"
    );
    setTimeout(() => window.print(), 450);
  }, [toast]);

  const toggleSidebar = useCallback(() => {
    if (isMobile) setDrawerOpen((v) => !v);
    else setSidebarVisible((v) => !v);
  }, [isMobile]);

  /* ---------- Atajos globales ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();
      if (mod && (key === "k" || key === "p")) {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (mod && (e.key === "`" || key === "ñ" || key === "j")) {
        e.preventDefault();
        toggleTerminal();
      } else if (mod && key === "b") {
        e.preventDefault();
        toggleSidebar();
      } else if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleTerminal, toggleSidebar]);

  const value = useMemo<IDEState>(
    () => ({
      tabs,
      active,
      openFile,
      closeTab,
      sidebarVisible,
      toggleSidebar,
      drawerOpen,
      setDrawerOpen,
      terminal,
      setTerminal,
      toggleTerminal,
      runCommand,
      pendingCommand,
      paletteOpen,
      setPaletteOpen,
      copyEmail,
      exportCv,
    }),
    [tabs, active, openFile, closeTab, sidebarVisible, toggleSidebar, drawerOpen, terminal, toggleTerminal, runCommand, pendingCommand, paletteOpen, copyEmail, exportCv]
  );

  return <IDEContext.Provider value={value}>{children}</IDEContext.Provider>;
}

export function useIDE() {
  const ctx = useContext(IDEContext);
  if (!ctx) throw new Error("useIDE debe usarse dentro de <IDEProvider>");
  return ctx;
}
