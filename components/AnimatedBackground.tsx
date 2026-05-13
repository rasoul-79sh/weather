"use client";

import { useTheme } from "@/components/providers/ThemeProvider";

type Props = { weatherCode: number };

// Map weather code to background style
function getBackgroundClass(code: number, isDark: boolean): string {
  const key = code;
  if (key === 0 || key === 1) return isDark ? "bg-gradient-sunny-dark" : "bg-gradient-sunny";
  if (key === 2 || key === 3) return isDark ? "bg-gradient-cloudy-dark" : "bg-gradient-cloudy";
  if (key >= 45 && key <= 67) return isDark ? "bg-gradient-rain-dark" : "bg-gradient-rain";
  if (key >= 71 && key <= 86) return isDark ? "bg-gradient-snow-dark" : "bg-gradient-snow";
  if (key >= 95) return "bg-gradient-storm";
  return isDark ? "bg-gradient-default-dark" : "bg-gradient-default";
}

export function AnimatedBackground({ weatherCode }: Props) {
  const { resolved } = useTheme();
  const isDark = resolved === "dark";
  const baseClass = getBackgroundClass(weatherCode, isDark);

  return (
    <div
      className={`fixed inset-0 -z-10 transition-all duration-1000 ${baseClass}`}
      aria-hidden
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 animate-float">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-white/30 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-sky-300/20 dark:bg-sky-900/30 blur-3xl" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-transparent via-transparent to-black/20 dark:to-black/40" />
      </div>
    </div>
  );
}
