import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, Info } from "lucide-react";

type ToastKind = "success" | "info";
interface Toast {
  id: number;
  message: ReactNode;
  kind: ToastKind;
}

const ToastContext = createContext<(message: ReactNode, kind?: ToastKind) => void>(() => {});

/** Notificaciones tipo toast, apiladas abajo a la derecha. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const show = useCallback((message: ReactNode, kind: ToastKind = "success") => {
    const id = ++nextId.current;
    setToasts((t) => [...t.slice(-2), { id, message, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-4 bottom-10 z-[100] flex flex-col items-end gap-2 sm:left-auto sm:right-5"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={`pointer-events-auto flex w-full items-center gap-3 rounded-lg border bg-elevated/95 px-4 py-3 text-sm text-fg shadow-2xl shadow-black/50 backdrop-blur sm:w-auto sm:max-w-sm ${
                t.kind === "success" ? "border-emerald/40" : "border-cyan/40"
              }`}
            >
              {t.kind === "success" ? (
                <CircleCheck className="size-5 shrink-0 text-emerald" />
              ) : (
                <Info className="size-5 shrink-0 text-cyan" />
              )}
              <span className="min-w-0">{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
