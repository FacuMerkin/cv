import type { ReactNode } from "react";
import { cx } from "./primitives";

/* =====================================================================
   Piezas del "editor": contenedor con números de línea + tokens de
   sintaxis. La sintaxis es decorativa y tenue: el contenido real
   (puestos, fechas, empresas) siempre tiene más peso visual.
   ===================================================================== */

export function CodeView({ children }: { children: ReactNode }) {
  return <div className="code-view max-w-[1000px] pb-16 pt-3">{children}</div>;
}

/** Una línea numerada. `block` = contenido alto (cards), `indent` = nivel de sangría. */
export function Line({
  children,
  block,
  indent = 0,
  className,
}: {
  children?: ReactNode;
  block?: boolean;
  indent?: 0 | 1 | 2;
  className?: string;
}) {
  return (
    <div className={cx("code-line min-h-[26px] pr-4 sm:pr-8", block && "py-2")}>
      <div
        className={cx(
          "min-w-0 font-mono text-[13.5px] leading-[26px]",
          indent === 1 && "pl-2 sm:pl-6",
          indent === 2 && "pl-4 sm:pl-12",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}

/* Tokens de sintaxis */
export const Comment = ({ children }: { children: ReactNode }) => <span className="italic text-faint">{children}</span>;
export const Kw = ({ children }: { children: ReactNode }) => <span className="text-violet">{children}</span>;
export const Type = ({ children }: { children: ReactNode }) => <span className="text-cyan">{children}</span>;
export const Str = ({ children }: { children: ReactNode }) => <span className="text-[#9ece6a]">{children}</span>;
export const Fn = ({ children }: { children: ReactNode }) => <span className="text-amber">{children}</span>;
export const Prop = ({ children }: { children: ReactNode }) => <span className="text-cyan">{children}</span>;
export const P = ({ children }: { children: ReactNode }) => <span className="text-muted">{children}</span>;

/** Encabezado markdown: "## Título" con el marcador atenuado */
export function MdHeading({ level = 2, children, id }: { level?: 1 | 2; children: ReactNode; id?: string }) {
  const Tag = level === 1 ? "h1" : "h2";
  return (
    <Tag
      id={id}
      className={cx(
        "font-mono font-bold text-fg",
        level === 1 ? "py-1 text-2xl leading-snug sm:text-[28px]" : "pt-1 text-[17px]"
      )}
    >
      <span className="mr-2 font-normal text-violet/70">{"#".repeat(level)}</span>
      {children}
    </Tag>
  );
}
