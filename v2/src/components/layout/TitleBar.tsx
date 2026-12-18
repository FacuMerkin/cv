import { Copy, Download, Menu, Play, Search } from "lucide-react";
import { useIDE } from "../../context/IDEContext";
import { Button } from "../ui/primitives";

/** Barra superior: menú mobile, buscador (Command Palette) y acciones rápidas. */
export function TitleBar() {
  const { setDrawerOpen, setPaletteOpen, runCommand, exportCv, copyEmail } = useIDE();

  return (
    <header className="flex h-11 shrink-0 items-center gap-3 border-b border-line bg-panel px-2.5 font-mono text-[13px] md:px-3">
      <button
        onClick={() => setDrawerOpen(true)}
        className="grid size-8 place-items-center rounded-md text-muted hover:bg-hover hover:text-fg md:hidden"
        aria-label="Abrir explorador"
      >
        <Menu className="size-5" />
      </button>

      <div className="hidden gap-2 md:flex" aria-hidden="true">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
      </div>

      {/* Buscador central → abre la Command Palette */}
      <div className="flex min-w-0 flex-1 justify-center">
        <button
          onClick={() => setPaletteOpen(true)}
          className="group flex w-full max-w-md items-center gap-2 rounded-md border border-line bg-bg/60 px-3 py-1.5 text-left text-muted transition hover:border-muted/50 hover:text-fg-2"
        >
          <Search className="size-3.5 shrink-0" />
          <span className="truncate">
            <span className="text-fg-2">facu-merkin</span>
            <span className="hidden sm:inline"> — buscar sección o acción</span>
          </span>
          <span className="ml-auto hidden shrink-0 items-center gap-1 text-[11px] sm:flex">
            <kbd>Ctrl</kbd>
            <kbd>K</kbd>
          </span>
        </button>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <Button variant="primary" size="sm" onClick={() => runCommand("whoami")} title="Ejecutar whoami en la terminal">
          <Play className="size-3 fill-current" /> <span className="hidden sm:inline">Run</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={exportCv} title="Exportar CV (PDF)">
          <Download className="size-3.5" /> <span className="hidden lg:inline">Export CV</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={copyEmail} title="Copiar email" className="hidden sm:inline-flex">
          <Copy className="size-3.5" /> <span className="hidden lg:inline">Copy email</span>
        </Button>
      </div>
    </header>
  );
}
