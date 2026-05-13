"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useUnit, toDisplayTemp, tempSuffix } from "@/components/providers/UnitProvider";
import { WEATHER_CODES } from "@/lib/types";
import type { WeatherData } from "@/lib/types";

type Props = { data: WeatherData };

const dayNames = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه", "شنبه"];

function getDayName(dateStr: string) {
  const d = new Date(dateStr);
  return dayNames[d.getDay()];
}

export function Forecast7Days({ data }: Props) {
  const { unit } = useUnit();
  const { resolved } = useTheme();
  const isDark = resolved === "dark";
  const daily = data.daily;
  const days = daily.time.slice(0, 7).map((time, i) => ({
    time,
    name: getDayName(time),
    code: daily.weather_code[i],
    max: Math.round(toDisplayTemp(daily.temperature_2m_max[i], unit)),
    min: Math.round(toDisplayTemp(daily.temperature_2m_min[i], unit)),
  }));

  const gridStroke = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)";
  const axisStroke = isDark ? "rgba(255,255,255,0.6)" : "rgba(51,65,85,0.8)";
  const tickFill = isDark ? "rgba(255,255,255,0.8)" : "#334155";

  return (
    <div className="rounded-3xl bg-white/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 p-6 backdrop-blur-sm shadow-lg dark:shadow-none">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">پیش‌بینی ۷ روزه</h3>
      <div className="h-48 w-full mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={days} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis dataKey="name" stroke={axisStroke} tick={{ fill: tickFill, fontSize: 11 }} />
            <YAxis stroke={axisStroke} tick={{ fill: tickFill, fontSize: 11 }} tickFormatter={(v) => `${v}°`} />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? "rgba(15,23,42,0.95)" : "rgba(255,255,255,0.98)",
                border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e2e8f0",
                borderRadius: "12px",
                color: isDark ? "#fff" : "#334155",
              }}
              formatter={(value) => [`${value ?? "-"} ${tempSuffix(unit)}`, ""]}
            />
            <Bar dataKey="max" fill="#0ea5e9" name="حداکثر" radius={[4, 4, 0, 0]} />
            <Bar dataKey="min" fill="#38bdf8" name="حداقل" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-col gap-3">
        {days.map((day) => {
          const code = WEATHER_CODES[day.code] ?? { label: "—", icon: "cloud" };
          return (
            <div
              key={day.time}
              className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-white/10 last:border-0"
            >
              <span className="text-slate-800 dark:text-white/90 font-medium min-w-[100px]">{day.name}</span>
              <span className="text-slate-600 dark:text-white/70 text-sm">{code.label}</span>
              <span className="text-slate-800 dark:text-white tabular-nums">
                {day.max}° / {day.min}°
                <span className="text-slate-600 dark:text-white/60 text-sm mr-1">{tempSuffix(unit)}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
