"use client";

import { Sun, Moon, Monitor, Thermometer } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useUnit } from "@/components/providers/UnitProvider";
import type { Theme } from "@/lib/storage";

export function Header() {
  const { theme, setTheme } = useTheme();
  const { unit, setUnit } = useUnit();

  const cycleTheme = () => {
    const next: Theme[] = ["light", "dark", "system"];
    const i = next.indexOf(theme);
    setTheme(next[(i + 1) % 3]);
  };

  return (
    <header className="flex items-center justify-between gap-4 py-4 px-2">
      <h1 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white">آب و هوا</h1>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setUnit(unit === "c" ? "f" : "c")}
          className="p-2 rounded-xl bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-slate-700 dark:text-white transition-colors shadow dark:shadow-none"
          title={unit === "c" ? "فارنهایت" : "سلسیوس"}
        >
          <Thermometer className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={cycleTheme}
          className="p-2 rounded-xl bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-slate-700 dark:text-white transition-colors flex items-center gap-1 shadow dark:shadow-none"
          title="حالت تاریک/روشن"
        >
          {theme === "light" && <Sun className="w-5 h-5" />}
          {theme === "dark" && <Moon className="w-5 h-5" />}
          {theme === "system" && <Monitor className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
}
