import { contact, education, experience, isPlaceholder, prettyUrl, profile, projects, stack } from "../data/cv";

/**
 * Versión limpia (blanco y negro, una columna) que solo aparece al imprimir.
 * "Export CV" → window.print() → "Guardar como PDF". Ideal para ATS.
 */
export function PrintCV() {
  const links = [contact.email, contact.linkedin, contact.github, contact.whatsapp].filter((l) => !isPlaceholder(l)).map(prettyUrl);

  const h2 = "mb-1.5 mt-4 border-b border-neutral-400 pb-0.5 text-[11pt] font-bold uppercase tracking-wider";

  return (
    <div className="hidden bg-white font-sans text-[10.5pt] leading-snug text-neutral-900 print:block">
      <header>
        <h1 className="text-[20pt] font-bold leading-tight">{profile.name}</h1>
        <p className="font-semibold">
          {profile.role} | {profile.focus} | {profile.studies}
        </p>
        <p className="text-[9.5pt] text-neutral-600">
          {profile.locationLong} · {profile.languages.map((l) => `${l.name} (${l.level})`).join(", ")}
        </p>
        <p className="text-[9.5pt] text-neutral-600">{links.join(" · ")}</p>
      </header>

      <h2 className={h2}>Perfil</h2>
      <p>{profile.about}</p>

      <h2 className={h2}>Experiencia</h2>
      {experience.map((x) => (
        <div key={x.role} className="mb-2 break-inside-avoid">
          <div className="flex justify-between gap-4">
            <span>
              <strong>{x.role}</strong> — {x.company}
              {x.urlLabel ? ` (${x.urlLabel})` : ""}
            </span>
            <span className="shrink-0 text-[9.5pt] text-neutral-600">
              {x.period}
              {x.periodExtra ? ` · ${x.periodExtra}` : ""}
            </span>
          </div>
          <ul className="ml-5 list-disc">
            {x.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2 className={h2}>Proyectos</h2>
      {projects.map((p) => (
        <p key={p.name} className="mb-1 break-inside-avoid">
          <strong>{p.name}</strong> — {p.description}
        </p>
      ))}

      <h2 className={h2}>Stack técnico</h2>
      {stack.map((g) => (
        <p key={g.key}>
          <strong>{g.label}:</strong> {g.items.map((i) => i.name).join(", ")}.
        </p>
      ))}

      <h2 className={h2}>Educación</h2>
      {education.map((e) => (
        <div key={e.title} className="flex justify-between gap-4">
          <span>
            <strong>{e.title}</strong> — {e.institution}
          </span>
          <span className="text-[9.5pt] text-neutral-600">{e.period}</span>
        </div>
      ))}
    </div>
  );
}
