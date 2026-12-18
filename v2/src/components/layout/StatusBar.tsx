import { CircleCheck, GitBranch, Languages, MapPin, SquareTerminal } from "lucide-react";
import { profile } from "../../data/cv";
import { fileById } from "../../data/files";
import { useIDE } from "../../context/IDEContext";
import { LiveDot } from "../ui/primitives";

/** Status bar estilo VS Code. */
export function StatusBar() {
  const { toggleTerminal, active, openFile } = useIDE();
  const item = "flex h-full items-center gap-1.5 whitespace-nowrap px-2.5";

  return (
    <footer className="flex h-[26px] shrink-0 items-center justify-between overflow-hidden border-t border-line bg-panel font-mono text-[11.5px] text-muted">
      <div className="flex h-full items-center">
        <span className={`${item} bg-cyan/15 text-cyan`}>
          <GitBranch className="size-3.5" /> main*
        </span>
        <span className={`${item} hidden sm:flex`}>
          <CircleCheck className="size-3.5" /> 0 errores
        </span>
        <button onClick={toggleTerminal} className={`${item} hover:bg-hover hover:text-fg`} title="Abrir/cerrar terminal">
          <SquareTerminal className="size-3.5" /> terminal
        </button>
      </div>

      <div className="flex h-full items-center">
        <span className={`${item} hidden md:flex`}>
          <MapPin className="size-3.5" /> {profile.location}
        </span>
        <span className={`${item} hidden md:flex`}>
          <Languages className="size-3.5" /> ES / EN
        </span>
        <span className={`${item} hidden lg:flex`} title={`Archivo actual: ${fileById(active).language}`}>
          TypeScript React
        </span>
        <button
          onClick={() => openFile("contacto")}
          className={`${item} bg-ok font-medium text-white transition-colors hover:bg-[#2ea043]`}
          title="Ir a contacto"
        >
          <LiveDot className="bg-white" /> {profile.status}
        </button>
      </div>
    </footer>
  );
}
