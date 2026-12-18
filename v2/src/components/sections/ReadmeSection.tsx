import { motion } from "framer-motion";
import { ArrowRight, Code2, Copy, Cpu, Download, Languages, MapPin, Users, Workflow, Globe, Wrench } from "lucide-react";
import { experience, itSupport, profile } from "../../data/cv";
import { Avatar } from "../ui/Avatar";
import { useIDE } from "../../context/IDEContext";
import { useTypewriter } from "../../hooks/useTypewriter";
import { CodeView, Comment, Line, MdHeading } from "../ui/Code";
import { Button, LiveDot, accentStyle } from "../ui/primitives";

const highlightIcons = [Code2, Workflow, Globe, Users];
const highlightColors = ["text-cyan bg-cyan/10", "text-emerald bg-emerald/10", "text-violet bg-violet/10", "text-amber bg-amber/10"];

/** README.md — Hero, perfil y resumen en 10 segundos. */
export function ReadmeSection() {
  const { openFile, exportCv, copyEmail, runCommand } = useIDE();
  const { typed, done } = useTypewriter(profile.name);

  return (
    <CodeView>
      <Line>
        <Comment>{"<!-- 👋 Hola! Este CV funciona como un editor. Navegá con el explorador, la terminal o Ctrl+K -->"}</Comment>
      </Line>
      <Line />

      {/* ---------- Hero (foto + nombre) ---------- */}
      <Line block>
        <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="min-w-0">
            <h1 className="py-1 font-mono text-[26px] font-bold leading-tight tracking-tight text-fg sm:text-4xl lg:text-[42px]" aria-label={profile.name}>
              <span className="mr-2 font-normal text-violet/70 sm:mr-3">#</span>
              <span aria-hidden="true">{typed}</span>
              <span
                aria-hidden="true"
                className={`ml-1 inline-block h-[0.9em] w-[0.5ch] translate-y-[0.1em] bg-cyan ${done ? "animate-blink" : ""}`}
              />
            </h1>
            <p className="text-sm">
              <Comment>// aka</Comment> <span className="font-medium text-amber">{profile.alias}</span>
            </p>
            <p className="pt-2 font-sans text-lg font-semibold leading-snug text-cyan sm:text-xl">
              {profile.role} <span className="mx-1 font-normal text-faint">|</span> {profile.focus}
            </p>
            <p className="font-sans text-[15px] text-fg-2">{profile.studies}</p>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, duration: 0.4 }}>
            <Avatar size={120} className="sm:size-[150px]!" />
          </motion.div>
        </div>
      </Line>
      <Line />

      <Line block className="font-sans">
        <ul className="flex flex-wrap gap-2 text-[13px]">
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-3 py-1">
            <MapPin className="size-3.5 text-rose" /> {profile.location}
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-3 py-1">
            <Languages className="size-3.5 text-blue" />
            {profile.languages.map((l, i) => (
              <span key={l.name}>
                {i > 0 && <span className="text-faint"> · </span>}
                {l.name} <span className="text-muted">({l.level})</span>
              </span>
            ))}
          </li>
          <li className="inline-flex items-center gap-2 rounded-full border border-emerald/40 bg-emerald/10 px-3 py-1 font-semibold text-emerald">
            <LiveDot /> {profile.status}
          </li>
        </ul>
      </Line>

      <Line block>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="primary" onClick={() => openFile("experiencia")}>
            Ver experiencia <ArrowRight className="size-4" />
          </Button>
          <Button onClick={exportCv}>
            <Download className="size-4" /> Descargar CV
          </Button>
          <Button onClick={copyEmail}>
            <Copy className="size-4" /> Copiar email
          </Button>
        </div>
      </Line>
      <Line />

      {/* ---------- Sobre mí ---------- */}
      <Line>
        <MdHeading>Sobre mí</MdHeading>
      </Line>
      <Line block className="font-sans">
        <p className="max-w-[70ch] text-[15.5px] leading-7 text-fg-2">{profile.about}</p>
      </Line>
      <Line />

      {/* ---------- En qué te puedo ayudar ---------- */}
      <Line>
        <MdHeading>En qué te puedo ayudar</MdHeading>
      </Line>
      <Line block className="font-sans">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {profile.highlights.map((h, i) => {
            const Icon = highlightIcons[i % highlightIcons.length];
            return (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                whileHover={{ y: -3 }}
                className="flex gap-3 rounded-xl border border-line bg-panel p-4 transition-colors hover:border-muted/50"
              >
                <div className={`grid size-9 shrink-0 place-items-center rounded-lg ${highlightColors[i % 4]}`}>
                  <Icon className="size-[18px]" />
                </div>
                <div>
                  <div className="text-[14.5px] font-semibold text-fg">{h.title}</div>
                  <div className="text-[13px] leading-snug text-muted">{h.text}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Line>
      <Line />

      {/* ---------- Soporte IT para empresas ---------- */}
      <Line>
        <MdHeading>Soporte IT para empresas</MdHeading>
      </Line>
      <Line block className="font-sans">
        <motion.div
          style={accentStyle("blue")}
          whileHover={{ y: -3 }}
          className="rounded-xl border border-line border-l-[3px] border-l-(--accent) bg-panel p-4 transition-colors hover:border-(--accent)/50 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue/10 text-blue">
                <Wrench className="size-5" />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-fg">{itSupport.title}</h3>
                <p className="max-w-[62ch] text-[14px] leading-snug text-muted">{itSupport.pitch}</p>
              </div>
            </div>
            <Button size="sm" onClick={() => openFile("contacto")} className="self-start">
              <Cpu className="size-3.5" /> Consultar
            </Button>
          </div>
          <ul className="mt-4 grid gap-x-6 gap-y-1.5 md:grid-cols-2">
            {itSupport.services.map((s) => (
              <li key={s} className="relative pl-5 text-[14px] leading-relaxed text-fg-2">
                <span className="absolute left-0.5 top-0 text-blue">▹</span>
                {s}
              </li>
            ))}
          </ul>
        </motion.div>
      </Line>
      <Line />

      {/* ---------- Experiencia en 10 segundos ---------- */}
      <Line>
        <MdHeading>Experiencia en 10 segundos</MdHeading>
      </Line>
      <Line block className="font-sans">
        <div className="divide-y divide-line-soft overflow-hidden rounded-xl border border-line">
          {experience.map((x) => (
            <button
              key={x.role}
              onClick={() => openFile("experiencia")}
              style={accentStyle(x.accent)}
              className="group grid w-full grid-cols-1 gap-0.5 border-l-[3px] border-l-(--accent) bg-panel px-4 py-3 text-left transition-colors hover:bg-hover sm:grid-cols-[1.4fr_1fr_auto] sm:items-center sm:gap-4"
            >
              <span className="text-[14.5px] font-semibold leading-snug text-fg">{x.role}</span>
              <span className="text-sm text-muted">{x.company}</span>
              <span className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs text-(--accent)">
                {x.current && <LiveDot />}
                {x.period}
                <ArrowRight className="hidden size-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 sm:block" />
              </span>
            </button>
          ))}
        </div>
      </Line>
      <Line />
      <Line>
        <Comment>
          {"<!-- Tip: probá "}
          <button onClick={() => runCommand("help")} className="not-italic text-cyan underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan">
            help
          </button>
          {" en la terminal o abrí la paleta con "}
          <kbd>Ctrl</kbd>+<kbd>K</kbd>
          {" -->"}
        </Comment>
      </Line>
    </CodeView>
  );
}
