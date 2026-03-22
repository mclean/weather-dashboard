import { useState, useRef, useEffect, useCallback } from "react";
import { Search, MapPin, X } from "lucide-react";
import { searchCities } from "../lib/api";
import type { GeocodingResult } from "../types/weather";

interface Props {
  onSelect: (lat: number, lon: number, name: string) => void;
}

export function SearchBar({ onSelect }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounced search
  const search = useCallback(async (q: string) => {
    if (q.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }
    setIsSearching(true);
    try {
      const cities = await searchCities(q);
      setResults(cities);
      setIsOpen(cities.length > 0);
      setHighlightIdx(-1);
    } catch {
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(value), 350);
  };

  const handleSelect = (city: GeocodingResult) => {
    const label = [city.name, city.state, city.country].filter(Boolean).join(", ");
    setQuery("");
    setResults([]);
    setIsOpen(false);
    onSelect(city.lat, city.lon, label);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIdx((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIdx((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && highlightIdx >= 0 && results[highlightIdx]) {
      e.preventDefault();
      handleSelect(results[highlightIdx]);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full sm:w-80">
      {/* Input */}
      <div className="flex items-center gap-2 rounded-xl border border-slate-700/60 bg-slate-800/60 px-4 py-2.5 transition-colors focus-within:border-sky-500/40">
        <Search className="h-4 w-4 shrink-0 text-slate-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search city..."
          className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 outline-none"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setResults([]);
              setIsOpen(false);
            }}
            className="text-slate-500 hover:text-slate-300"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {isOpen && (
        <ul className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-xl border border-slate-700/60 bg-slate-900/95 shadow-2xl backdrop-blur-lg">
          {results.map((city, idx) => {
            const label = [city.name, city.state, city.country].filter(Boolean).join(", ");
            return (
              <li key={`${city.lat}-${city.lon}-${idx}`}>
                <button
                  onClick={() => handleSelect(city)}
                  onMouseEnter={() => setHighlightIdx(idx)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors ${
                    idx === highlightIdx ? "bg-slate-800" : "hover:bg-slate-800/60"
                  }`}
                >
                  <MapPin className="h-4 w-4 shrink-0 text-sky-400/70" />
                  <span className="text-slate-200">{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Loading indicator */}
      {isSearching && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
        </div>
      )}
    </div>
  );
}
