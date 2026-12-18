import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Download, Mail, MessageCircle, Send } from "lucide-react";
import { contact, isPlaceholder, prettyUrl, profile } from "../../data/cv";
import { useIDE } from "../../context/IDEContext";
import { useToast } from "../../context/ToastContext";
import { CodeView, Comment, Fn, Line, P, Str } from "../ui/Code";
import { Button, GithubIcon, LinkedinIcon, linkButtonClass } from "../ui/primitives";

interface ContactLink {
  key: string;
  value: string;
  href: string;
  icon: ReactNode;
  copy?: boolean;
}

/** contacto.sh — links directos + formulario que abre el cliente de mail. */
export function ContactSection() {
  const { copyEmail, exportCv } = useIDE();
  const toast = useToast();
  const [form, setForm] = useState({ name: "", company: "", message: "" });

  const links: ContactLink[] = [
    { key: "EMAIL", value: contact.email, href: `mailto:${contact.email}`, icon: <Mail className="size-4" />, copy: true },
    { key: "LINKEDIN", value: contact.linkedin, href: contact.linkedin, icon: <LinkedinIcon className="size-4" /> },
    { key: "GITHUB", value: contact.github, href: contact.github, icon: <GithubIcon className="size-4" /> },
    { key: "WHATSAPP", value: contact.whatsapp, href: contact.whatsapp, icon: <MessageCircle className="size-4" /> },
  ].filter((l) => !isPlaceholder(l.value));

  // No hay backend: el formulario arma un mailto con asunto y cuerpo listos.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Contacto desde tu CV${form.company ? ` — ${form.company}` : ""}`;
    const body = `Hola Facu,\n\n${form.message}\n\n— ${form.name}${form.company ? ` (${form.company})` : ""}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast("Abriendo tu cliente de correo…", "info");
  };

  const input =
    "w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-fg placeholder:text-faint outline-none transition focus:border-cyan/60 focus:ring-2 focus:ring-cyan/15";

  return (
    <CodeView>
      <Line>
        <Comment>#!/usr/bin/env bash</Comment>
      </Line>
      <Line>
        <Comment># contacto.sh — ¿Hablamos? Respondo rápido 👇</Comment>
      </Line>
      <Line />

      {links.map((l) => (
        <Line key={l.key}>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-cyan">{l.key}</span>
            <P>=</P>
            <a
              href={l.href}
              {...(l.copy ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="break-all hover:underline"
            >
              <Str>"{prettyUrl(l.value)}"</Str>
            </a>
            {l.copy && (
              <button onClick={copyEmail} className="ml-1 inline-flex items-center gap-1 rounded px-1.5 text-xs text-muted transition hover:bg-hover hover:text-fg">
                <Copy className="size-3" /> copiar
              </button>
            )}
          </div>
        </Line>
      ))}
      <Line />
      <Line>
        <Fn>echo</Fn> <Str>"📍 {profile.locationLong}"</Str>
      </Line>
      <Line>
        <Fn>echo</Fn> <Str>"🟢 Status: {profile.status}"</Str>
      </Line>
      <Line />

      {/* Tarjetas de contacto grandes (lo más fácil para un recruiter) */}
      <Line block>
        <div className="grid gap-3 font-sans sm:grid-cols-2">
          {links.map((l, i) => (
            <motion.a
              key={l.key}
              href={l.href}
              {...(l.copy ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3 }}
              className="group flex items-center gap-3 rounded-xl border border-line bg-panel p-4 transition-colors hover:border-cyan/50"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-cyan/10 text-cyan">{l.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs uppercase tracking-wider text-muted">{l.key.toLowerCase()}</span>
                <span className="block truncate font-medium text-fg">{prettyUrl(l.value)}</span>
              </span>
              <ArrowUpRight className="size-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" />
            </motion.a>
          ))}
        </div>
      </Line>
      <Line block>
        <div className="flex flex-wrap gap-2.5">
          <a href={`mailto:${contact.email}`} className={linkButtonClass("primary")}>
            <Mail className="size-4" /> Enviar email
          </a>
          <Button onClick={copyEmail}>
            <Copy className="size-4" /> Copiar email
          </Button>
          <Button onClick={exportCv}>
            <Download className="size-4" /> Descargar CV
          </Button>
        </div>
      </Line>
      <Line />

      {/* Formulario */}
      <Line>
        <Fn>send_message</Fn> <P>{"() {"}</P>
      </Line>
      <Line block indent={1}>
        <form onSubmit={onSubmit} className="max-w-2xl space-y-3 rounded-xl border border-line bg-panel p-4 font-sans sm:p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="font-mono text-xs text-muted">--nombre</span>
              <input
                required
                className={input}
                placeholder="Tu nombre"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label className="space-y-1">
              <span className="font-mono text-xs text-muted">--empresa (opcional)</span>
              <input
                className={input}
                placeholder="Empresa / proyecto"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="font-mono text-xs text-muted">--mensaje</span>
            <textarea
              required
              rows={4}
              className={`${input} resize-y`}
              placeholder="Contame sobre el puesto o proyecto…"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-faint">Se abre tu app de correo con el mensaje listo.</span>
            <Button type="submit" variant="primary">
              <Send className="size-4" /> Enviar
            </Button>
          </div>
        </form>
      </Line>
      <Line>
        <P>{"}"}</P>
      </Line>
    </CodeView>
  );
}
