"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";
import { searchCities } from "@/lib/weather-api";
import type { GeoLocation } from "@/lib/types";

type Props = {
  onSelect: (loc: GeoLocation) => void;
  placeholder?: string;
  className?: string;
};

export function CitySearch({ onSelect, placeholder = "جستجوی شهر...", className = "" }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoLocation[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const fetchCities = useCallback(async (q: string) => {
    if (!q.trim() || q.length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const list = await searchCities(q);
      setResults(list);
      setOpen(true);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query.trim()) {
      setResults([]);
      setOpen(false);
      return;
    }
    debounceRef.current = setTimeout(() => fetchCities(query), 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, fetchCities]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <div className="flex items-center gap-2 rounded-2xl bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-4 py-3 focus-within:ring-2 focus-within:ring-sky-400/50 shadow-lg dark:shadow-none">
        <Search className="w-5 h-5 text-slate-500 dark:text-white/70" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-slate-800 dark:text-white placeholder-slate-500 dark:placeholder-white/50 outline-none text-lg"
          dir="rtl"
        />
        {loading && <Loader2 className="w-5 h-5 animate-spin text-slate-500 dark:text-white/70" />}
      </div>
      {open && results.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-slate-900/95 border border-slate-200 dark:border-white/10 shadow-xl overflow-hidden z-50 max-h-72 overflow-y-auto">
          {results.map((loc) => (
            <li key={loc.id}>
              <button
                type="button"
                onClick={() => {
                  onSelect(loc);
                  setQuery("");
                  setResults([]);
                  setOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-right hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-slate-800 dark:text-white"
              >
                <MapPin className="w-4 h-4 text-sky-500 dark:text-sky-400 flex-shrink-0" />
                <span className="font-medium">{loc.name}</span>
                <span className="text-slate-500 dark:text-white/60 text-sm">{loc.country}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
