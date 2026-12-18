import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useIDE } from "../../context/IDEContext";
import { useIsMobile } from "../../hooks/useMediaQuery";
import { FILES } from "../../data/files";
import { COMMANDS, SUGGESTED, type CommandCtx } from "./commands";
import { cx } from "../ui/primitives";

interface OutLine {
  id: number;
  node: ReactNode;
  echo?: boolean;
}

const HEADER_H = 38;
const MIN_H = 140;

const Prompt = () => (
  <span className="shrink-0">
    <span className="text-emerald">facu@cv</span>
    <span className="text-muted">:</span>
    <span className="text-blue">~</span>
    <span className="text-muted">$</span>
  </span>
);

/**
 * Terminal del panel inferior.
 * - Abrir / minimizar / cerrar con animación (siempre montada para conservar el historial).
 * - Redimensionable arrastrando el borde superior.
 * - Historial (↑ ↓), autocompletado (Tab), Ctrl+L limpia.
 */
export function Terminal() {
  const { terminal, setTerminal, pendingCommand, openFile, copyEmail, exportCv, runCommand } = useIDE();
  const isMobile = useIsMobile();

  const [lines, setLines] = useState<OutLine[]>(() => [
    {
      id: 0,
      node: (
        <span className="text-muted">
          CV Terminal v2.0 — escribí <span className="text-cyan">help</span> o tocá un comando de arriba.
        </span>
      ),
    },
  ]);
  const [value, setValue] = useState("");
  const [height, setHeight] = useState(() => (window.innerWidth < 768 ? Math.round(window.innerHeight * 0.45) : 270));
  const [dragging, setDragging] = useState(false);

  const history = useRef<string[]>([]);
  const hIndex = useRef(-1);
  const nextId = useRef(0);
  const lastNonce = useRef(0);
  const outRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const print = useCallback((nodes: ReactNode[], echo = false) => {
    setLines((l) => [...l, ...nodes.map((node) => ({ id: ++nextId.current, node, echo }))]);
  }, []);

  const exec = useCallback(
    (raw: string) => {
      const cmdLine = raw.trim();
      print([cmdLine], true);
      if (!cmdLine) return;
      history.current.unshift(cmdLine);
      hIndex.current = -1;

      const [name, ...rest] = cmdLine.split(/\s+/);
      const cmd = COMMANDS[name.toLowerCase()];
      const ctx: CommandCtx = { openFile, copyEmail, exportCv, run: runCommand };
      if (!cmd) {
        print([
          <span>
            <span className="text-rose">command not found: {name}</span>
            <span className="text-muted"> — escribí </span>
            <button onClick={() => runCommand("help")} className="text-cyan underline underline-offset-4">
              help
            </button>
          </span>,
        ]);
        return;
      }
      const out = cmd.run(rest.join(" "), ctx);
      if (out === "clear") setLines([]);
      else print(out);
    },
    [print, openFile, copyEmail, exportCv, runCommand]
  );

  // Comandos lanzados desde afuera (botón Run, Command Palette, chips…)
  useEffect(() => {
    if (pendingCommand && pendingCommand.nonce !== lastNonce.current) {
      lastNonce.current = pendingCommand.nonce;
      exec(pendingCommand.cmd);
    }
  }, [pendingCommand, exec]);

  // Auto-scroll y foco al abrir
  useEffect(() => {
    outRef.current?.scrollTo({ top: outRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);
  useEffect(() => {
    if (terminal === "open" && !isMobile) setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 120);
  }, [terminal, isMobile]);

  /* ---------- Teclado ---------- */
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      exec(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (hIndex.current < history.current.length - 1) setValue(history.current[++hIndex.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIndex.current = Math.max(hIndex.current - 1, -1);
      setValue(hIndex.current === -1 ? "" : history.current[hIndex.current]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      autocomplete();
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  const autocomplete = () => {
    const parts = value.split(/\s+/);
    if (parts.length === 1) {
      const matches = Object.keys(COMMANDS).filter((c) => !COMMANDS[c].hidden && c.startsWith(parts[0].toLowerCase()));
      if (matches.length === 1) setValue(matches[0] + " ");
      else if (matches.length > 1) print([<span className="text-muted">{matches.join("   ")}</span>]);
    } else if (parts[0] === "open") {
      const q = (parts[1] ?? "").toLowerCase();
      const matches = FILES.filter((f) => f.name.toLowerCase().startsWith(q));
      if (matches.length === 1) setValue(`open ${matches[0].name}`);
      else if (matches.length > 1) print([<span className="text-muted">{matches.map((f) => f.name).join("   ")}</span>]);
    }
  };

  /* ---------- Resize arrastrando el borde superior ---------- */
  const startResize = (e: ReactPointerEvent) => {
    e.preventDefault();
    if (terminal !== "open") setTerminal("open");
    setDragging(true);
    const startY = e.clientY;
    const startH = height;
    const onMove = (ev: PointerEvent) => {
      const max = window.innerHeight * 0.8;
      setHeight(Math.min(max, Math.max(MIN_H, startH + (startY - ev.clientY))));
    };
    const onUp = () => {
      setDragging(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const targetH = terminal === "closed" ? 0 : terminal === "minimized" ? HEADER_H : height;

  return (
    <motion.section
      aria-label="Terminal"
      inert={terminal === "closed"}
      initial={false}
      animate={{ height: targetH }}
      transition={dragging ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 40 }}
      className={cx("relative flex shrink-0 flex-col overflow-hidden bg-bg", terminal !== "closed" && "border-t border-line")}
    >
      {/* Handle de resize */}
      <div
        onPointerDown={startResize}
        onDoubleClick={() => setTerminal(terminal === "minimized" ? "open" : "minimized")}
        className={cx(
          "absolute inset-x-0 top-0 z-10 h-1.5 cursor-row-resize touch-none transition-colors hover:bg-cyan/40",
          dragging && "bg-cyan/60"
        )}
        title="Arrastrá para redimensionar"
      />

      {/* Header: pestañas + chips + controles */}
      <div className="flex shrink-0 items-center gap-3 border-b border-line-soft pl-4 pr-2 font-mono text-[11px]" style={{ height: HEADER_H }}>
        <button
          onClick={() => setTerminal(terminal === "minimized" ? "open" : "minimized")}
          className="shrink-0 border-b border-fg pb-0.5 tracking-[0.08em] text-fg"
        >
          TERMINAL
        </button>
        <div className="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto py-1">
          {SUGGESTED.map((c) => (
            <button
              key={c}
              onClick={() => runCommand(c)}
              className="shrink-0 rounded-full border border-line px-2.5 py-0.5 text-xs text-cyan transition hover:border-cyan/50 hover:bg-cyan/10"
            >
              <span className="text-faint">$ </span>
              {c}
            </button>
          ))}
        </div>
        <div className="flex shrink-0 items-center">
          <button
            onClick={() => setTerminal(terminal === "minimized" ? "open" : "minimized")}
            className="grid size-7 place-items-center rounded-md text-muted hover:bg-hover hover:text-fg"
            aria-label={terminal === "minimized" ? "Expandir terminal" : "Minimizar terminal"}
            title={terminal === "minimized" ? "Expandir" : "Minimizar"}
          >
            {terminal === "minimized" ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </button>
          <button
            onClick={() => setTerminal("closed")}
            className="grid size-7 place-items-center rounded-md text-muted hover:bg-hover hover:text-fg"
            aria-label="Cerrar terminal"
            title="Cerrar (Ctrl+`)"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>

      {/* Salida + input */}
      <div
        className="flex min-h-0 flex-1 cursor-text flex-col px-4 pb-2.5 pt-2 font-mono text-[13px] leading-relaxed"
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest("a,button") && !window.getSelection()?.toString()) inputRef.current?.focus();
        }}
      >
        <div ref={outRef} className="min-h-0 flex-1 overflow-y-auto" aria-live="polite">
          {lines.map((l) => (
            <motion.div
              key={l.id}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
              className={cx("whitespace-pre-wrap break-words", l.echo && "mt-1.5 text-fg")}
            >
              {l.echo ? (
                <>
                  <Prompt /> {l.node}
                </>
              ) : (
                l.node
              )}
            </motion.div>
          ))}
        </div>
        <label className="flex items-center gap-2 pt-1">
          <Prompt />
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Escribí un comando"
            placeholder="escribí help…"
            className="min-w-0 flex-1 bg-transparent text-fg caret-cyan outline-none placeholder:text-gutter"
          />
        </label>
      </div>
    </motion.section>
  );
}
