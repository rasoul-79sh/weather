"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getStoredUnit, setStoredUnit, type TempUnit } from "@/lib/storage";

type UnitContextType = { unit: TempUnit; setUnit: (u: TempUnit) => void };

const UnitContext = createContext<UnitContextType | null>(null);

export function UnitProvider({ children }: { children: React.ReactNode }) {
  const [unit, setUnitState] = useState<TempUnit>("c");

  useEffect(() => {
    setUnitState(getStoredUnit());
  }, []);

  const setUnit = (u: TempUnit) => {
    setUnitState(u);
    setStoredUnit(u);
  };

  return (
    <UnitContext.Provider value={{ unit, setUnit }}>
      {children}
    </UnitContext.Provider>
  );
}

export function useUnit() {
  const ctx = useContext(UnitContext);
  if (!ctx) throw new Error("useUnit must be used within UnitProvider");
  return ctx;
}

export function toDisplayTemp(celsius: number, unit: TempUnit): number {
  return unit === "f" ? (celsius * 9) / 5 + 32 : celsius;
}

export function tempSuffix(unit: TempUnit): string {
  return unit === "f" ? "°F" : "°C";
}
