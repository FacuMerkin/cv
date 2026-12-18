import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "../../data/cv";
import { CodeView, Line, MdHeading } from "../ui/Code";
import { Badge, accentStyle } from "../ui/primitives";

/** educacion.md — formación académica. */
export function EducationSection() {
  return (
    <CodeView>
      <Line>
        <MdHeading level={1}>Educación</MdHeading>
      </Line>
      <Line />

      {education.map((e, i) => (
        <Line block key={e.title}>
          <motion.article
            style={accentStyle(e.current ? "cyan" : "violet")}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3 }}
            className="flex max-w-3xl flex-wrap items-center gap-4 rounded-xl border border-line border-l-[3px] border-l-(--accent) bg-panel p-4 font-sans transition-colors hover:border-(--accent)/50 sm:flex-nowrap sm:p-5"
          >
            <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-(--accent)/10 text-(--accent)">
              <GraduationCap className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[17px] font-bold leading-snug text-fg">{e.title}</h3>
              <div className="text-[14.5px] text-muted">{e.institution}</div>
            </div>
            <Badge tone={e.current ? "live" : "done"}>{e.period}</Badge>
          </motion.article>
        </Line>
      ))}

      <Line />
      <Line className="font-sans">
        <p className="text-[14.5px] text-muted">
          Formación continua en desarrollo web, automatización y herramientas de IA aplicadas al desarrollo.
        </p>
      </Line>
    </CodeView>
  );
}
