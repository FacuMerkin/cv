import { Braces, FileCode2, FileTerminal, FileText, type LucideIcon } from "lucide-react";

/* Archivos del "proyecto" que se muestran en el explorador y las pestañas. */
export type FileId = "readme" | "experiencia" | "proyectos" | "stack" | "educacion" | "contacto";

export interface FileDef {
  id: FileId;
  name: string;
  title: string; // nombre "humano" de la sección
  language: string; // se muestra en la status bar
  icon: LucideIcon;
  color: string; // clase de color del ícono
}

export const FILES: FileDef[] = [
  { id: "readme", name: "README.md", title: "Perfil", language: "Markdown", icon: FileText, color: "text-blue" },
  { id: "experiencia", name: "experiencia.json", title: "Experiencia", language: "JSON", icon: Braces, color: "text-amber" },
  { id: "proyectos", name: "proyectos.ts", title: "Proyectos", language: "TypeScript", icon: FileCode2, color: "text-[#4d9fff]" },
  { id: "stack", name: "stack.config.js", title: "Stack técnico", language: "JavaScript", icon: FileCode2, color: "text-[#f1e05a]" },
  { id: "educacion", name: "educacion.md", title: "Educación", language: "Markdown", icon: FileText, color: "text-blue" },
  { id: "contacto", name: "contacto.sh", title: "Contacto", language: "Shell Script", icon: FileTerminal, color: "text-emerald" },
];

export const fileById = (id: FileId) => FILES.find((f) => f.id === id)!;
export const isFileId = (v: string): v is FileId => FILES.some((f) => f.id === v);
