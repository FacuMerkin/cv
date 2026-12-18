import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../data/cv";
import { CodeView, Comment, Kw, Line, P, Str, Type } from "../ui/Code";
import { Badge, TagList, accentStyle } from "../ui/primitives";

const statusLabel = { live: "En producción", ongoing: "En curso", campaign: "Campaña finalizada" } as const;
const statusTone = { live: "live", ongoing: "wip", campaign: "done" } as const;

/** proyectos.ts — cards interactivas con hover. */
export function ProjectsSection() {
  return (
    <CodeView>
      <Line>
        <Kw>import type</Kw> <P>{"{"}</P> <Type>Project</Type> <P>{"}"}</P> <Kw>from</Kw> <Str>"./facu"</Str>
        <P>;</P>
      </Line>
      <Line />
      <Line>
        <Comment>// Proyectos reales en los que trabajé — pasá el mouse por las cards</Comment>
      </Line>
      <Line>
        <Kw>export const</Kw> <span className="text-blue">proyectos</span>
        <P>:</P> <Type>Project</Type>
        <P>[] = [</P>
      </Line>

      <Line block indent={1}>
        <div className="grid gap-4 font-sans md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              style={accentStyle(p.accent)}
              tabIndex={0}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.35 }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col gap-3 overflow-hidden rounded-xl border border-line bg-panel p-5 outline-none transition-[border-color,box-shadow] hover:border-(--accent)/50 hover:shadow-[0_16px_40px_-18px_var(--accent)] focus-visible:border-(--accent)/60"
            >
              {/* Barra superior que se expande al hover */}
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.15] bg-(--accent) transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              {/* Glow sutil */}
              <span className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-(--accent) opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-10" />

              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11.5px] text-muted">{p.kind}</span>
                <Badge tone={statusTone[p.status]}>{statusLabel[p.status]}</Badge>
              </div>
              <h3 className="text-lg font-bold leading-snug text-fg transition-colors group-hover:text-(--accent)">{p.name}</h3>
              <p className="flex-1 text-[14px] leading-relaxed text-fg-2">{p.description}</p>
              <TagList tags={p.tags} />
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 font-mono text-[13px] text-cyan hover:underline"
                >
                  {p.urlLabel} <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </Line>

      <Line>
        <P>];</P>
      </Line>
    </CodeView>
  );
}
