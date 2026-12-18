import { useEffect, useRef, type ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { FileId } from "../../data/files";
import { useIDE } from "../../context/IDEContext";
import { ReadmeSection } from "../sections/ReadmeSection";
import { ExperienceSection } from "../sections/ExperienceSection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { StackSection } from "../sections/StackSection";
import { EducationSection } from "../sections/EducationSection";
import { ContactSection } from "../sections/ContactSection";

const SECTIONS: Record<FileId, ComponentType> = {
  readme: ReadmeSection,
  experiencia: ExperienceSection,
  proyectos: ProjectsSection,
  stack: StackSection,
  educacion: EducationSection,
  contacto: ContactSection,
};

/** Área del editor: renderiza el archivo activo con transición entre pestañas. */
export function Editor() {
  const { active } = useIDE();
  const scroller = useRef<HTMLDivElement>(null);
  const Section = SECTIONS[active];

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [active]);

  return (
    <div ref={scroller} className="relative min-h-0 flex-1 overflow-auto" tabIndex={-1}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Section />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
