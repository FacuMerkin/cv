import { Fragment } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, CalendarDays } from "lucide-react";
import { experience } from "../../data/cv";
import { CodeView, Comment, Line, P } from "../ui/Code";
import { Badge, TagList, accentStyle } from "../ui/primitives";

/** experiencia.json — timeline de puestos, del más reciente al más antiguo. */
export function ExperienceSection() {
  return (
    <CodeView>
      <Line>
        <Comment>// experiencia.json — ordenada de la más reciente a la más antigua</Comment>
      </Line>
      <Line>
        <P>[</P>
      </Line>

      {experience.map((x, i) => (
        <Fragment key={x.role}>
          <Line indent={1}>
            <P>{"{"}</P>{" "}
            <Comment>
              // {i + 1}/{experience.length} · {x.type}
            </Comment>
          </Line>
          <Line block indent={1}>
            <motion.article
              style={accentStyle(x.accent)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ y: -3 }}
              className="relative rounded-xl border border-line border-l-[3px] border-l-(--accent) bg-panel p-4 font-sans transition-[border-color,box-shadow] hover:border-(--accent)/50 hover:shadow-[0_12px_32px_-14px_var(--accent)] sm:p-5"
            >
              <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <h3 className="text-[17px] font-bold leading-snug text-fg sm:text-lg">{x.role}</h3>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-medium text-(--accent)">
                    <Building2 className="size-4 shrink-0 opacity-80" />
                    {x.company}
                    {x.url && (
                      <a
                        href={x.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 font-mono text-[13px] text-cyan hover:underline"
                      >
                        {x.urlLabel} <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                  {x.current && <Badge tone="live">Actual</Badge>}
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[13px] text-fg-2">
                    <CalendarDays className="size-3.5 text-muted" />
                    {x.period}
                  </span>
                  {x.periodExtra && <span className="whitespace-nowrap font-mono text-[11.5px] text-muted">{x.periodExtra}</span>}
                </div>
              </header>

              <ul className="my-3.5 space-y-1.5">
                {x.bullets.map((b) => (
                  <li key={b} className="relative pl-5 text-[14.5px] leading-relaxed text-fg-2">
                    <span className="absolute left-0.5 top-0 text-(--accent)">▹</span>
                    {b}
                  </li>
                ))}
              </ul>
              <TagList tags={x.tags} />
            </motion.article>
          </Line>
          <Line indent={1}>
            <P>{i < experience.length - 1 ? "}," : "}"}</P>
          </Line>
        </Fragment>
      ))}

      <Line>
        <P>]</P>
      </Line>
    </CodeView>
  );
}
