import { useState } from "react";
import { profile } from "../../data/cv";
import { cx } from "./primitives";

const initials = profile.alias
  .split(" ")
  .map((w) => w[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

/**
 * Foto de perfil con borde degradado. Busca `public/<profile.photo>`;
 * si no existe, muestra las iniciales para que nunca quede un ícono roto.
 */
export function Avatar({ size = 112, className }: { size?: number; className?: string }) {
  const [failed, setFailed] = useState(!profile.photo);
  const src = `${import.meta.env.BASE_URL}${profile.photo}`;

  return (
    <div
      className={cx("relative shrink-0 rounded-2xl bg-gradient-to-br from-cyan via-violet to-emerald p-[2px] shadow-lg shadow-cyan/10", className)}
      style={{ width: size, height: size }}
    >
      <div className="grid size-full place-items-center overflow-hidden rounded-[14px] bg-panel">
        {failed ? (
          <span className="font-mono font-bold text-cyan" style={{ fontSize: size * 0.32 }} aria-label={profile.name}>
            {initials}
          </span>
        ) : (
          <img src={src} alt={`Foto de ${profile.name}`} onError={() => setFailed(true)} className="size-full object-cover" />
        )}
      </div>
    </div>
  );
}
