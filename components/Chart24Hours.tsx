"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useUnit, toDisplayTemp, tempSuffix } from "@/components/providers/UnitProvider";
import { getNext24Hours } from "@/lib/weather-api";
import type { WeatherData } from "@/lib/types";

type Props = { data: WeatherData };

export function Chart24Hours({ data }: Props) {
  const { unit } = useUnit();
  const { resolved } = useTheme();
  const isDark = resolved === "dark";
  const hours = getNext24Hours(data).map((h) => ({
    ...h,
    temp: Math.round(toDisplayTemp(h.temp, unit)),
    label: new Date(h.time).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" }),
  }));

  const gridStroke = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)";
  const axisStroke = isDark ? "rgba(255,255,255,0.6)" : "rgba(51,65,85,0.8)";
  const tickFill = isDark ? "rgba(255,255,255,0.8)" : "#334155";

  return (
    <div className="rounded-3xl bg-white/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 p-6 backdrop-blur-sm shadow-lg dark:shadow-none">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">دما در ۲۴ ساعت آینده</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={hours} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis
              dataKey="label"
              stroke={axisStroke}
              tick={{ fill: tickFill, fontSize: 12 }}
              tickFormatter={(v) => v}
            />
            <YAxis
              stroke={axisStroke}
              tick={{ fill: tickFill, fontSize: 12 }}
              tickFormatter={(v) => `${v}${unit === "f" ? "°F" : "°C"}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? "rgba(15,23,42,0.95)" : "rgba(255,255,255,0.98)",
                border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e2e8f0",
                borderRadius: "12px",
                color: isDark ? "#fff" : "#334155",
              }}
              labelStyle={{ color: isDark ? "#fff" : "#334155" }}
              formatter={(value) => [`${value ?? "-"} ${tempSuffix(unit)}`, "دما"]}
              labelFormatter={(label) => `ساعت ${label}`}
            />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#0ea5e9"
              strokeWidth={2}
              dot={{ fill: "#0ea5e9", r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
