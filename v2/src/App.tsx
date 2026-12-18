import { MotionConfig } from "framer-motion";
import { ToastProvider } from "./context/ToastContext";
import { IDEProvider } from "./context/IDEContext";
import { TitleBar } from "./components/layout/TitleBar";
import { ActivityBar } from "./components/layout/ActivityBar";
import { Sidebar } from "./components/layout/Sidebar";
import { Breadcrumbs, Tabs } from "./components/layout/Tabs";
import { Editor } from "./components/layout/Editor";
import { StatusBar } from "./components/layout/StatusBar";
import { Terminal } from "./components/terminal/Terminal";
import { CommandPalette } from "./components/CommandPalette";
import { PrintCV } from "./components/PrintCV";

/*
  ┌──────────────────────── TitleBar ────────────────────────┐
  │ Activity │ Sidebar │ Tabs / Breadcrumbs                   │
  │   Bar    │         │ Editor (sección activa)              │
  │          │         │ Terminal (panel inferior)            │
  └──────────────────────── StatusBar ───────────────────────┘
*/
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <IDEProvider>
          <div className="flex h-dvh flex-col print:hidden">
            <TitleBar />
            <div className="flex min-h-0 flex-1">
              <ActivityBar />
              <Sidebar />
              <main className="flex min-w-0 flex-1 flex-col bg-bg">
                <Tabs />
                <Breadcrumbs />
                <Editor />
                <Terminal />
              </main>
            </div>
            <StatusBar />
          </div>
          <CommandPalette />
          <PrintCV />
        </IDEProvider>
      </ToastProvider>
    </MotionConfig>
  );
}
