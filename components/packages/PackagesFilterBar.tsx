"use client";

import React, { useState } from "react";
import {
  Search,
  Filter,
  X,
  RotateCcw,
  SlidersHorizontal,
  Mountain,
  Palmtree,
  Landmark,
  Trees,
  HeartHandshake,
  Users,
  Grid,
  List as ListIcon,
  ChevronDown,
} from "lucide-react";
import { Region, ThemeType } from "@/data/types";
import { packages } from "@/data/packages";

export interface FilterState {
  search: string;
  theme: string;
  region: string;
  maxBudget: number; // max price slider up to 40,000
  duration: string; // "all", "2to3", "4to5", "6to7", "8plus"
  preference: string; // "all", "Pure Veg friendly", etc.
}

interface PackagesFilterBarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  totalResults: number;
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
  onFilterChange: () => void;
}

const themeConfigs: { name: ThemeType; icon: React.ComponentType<{ className?: string }> }[] = [
  { name: "Hills", icon: Mountain },
  { name: "Beaches", icon: Palmtree },
  { name: "Heritage", icon: Landmark },
  { name: "Wildlife", icon: Trees },
  { name: "Honeymoon", icon: HeartHandshake },
  { name: "Family", icon: Users },
];

const regionList: (Region | "all")[] = [
  "all",
  "North India",
  "Rajasthan",
  "South India",
  "East & North-East",
  "Beaches",
];

export const preferenceOptions = [
  "all",
  "Pure Veg friendly",
  "Jain food available",
  "Senior-citizen friendly",
  "Kid-friendly",
  "Pet-friendly",
  "Wheelchair accessible",
  "Low-altitude",
  "Easy fitness",
  "Moderate fitness",
  "Challenging fitness",
];

export default function PackagesFilterBar({
  filters,
  setFilters,
  totalResults,
  viewMode,
  setViewMode,
  onFilterChange,
}: PackagesFilterBarProps) {
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const themeCounts = themeConfigs.reduce((acc, t) => {
    acc[t.name] = packages.filter((p) => p.theme === t.name).length;
    return acc;
  }, {} as Record<string, number>);

  const handleSearchChange = (val: string) => {
    setFilters((prev) => ({ ...prev, search: val }));
    onFilterChange();
  };

  const handleThemeToggle = (themeName: string) => {
    setFilters((prev) => ({
      ...prev,
      theme: prev.theme === themeName ? "all" : themeName,
    }));
    onFilterChange();
  };

  const handleRegionChange = (reg: string) => {
    setFilters((prev) => ({ ...prev, region: reg }));
    onFilterChange();
  };

  const handleBudgetChange = (max: number) => {
    setFilters((prev) => ({ ...prev, maxBudget: max }));
    onFilterChange();
  };

  const handleDurationChange = (dur: string) => {
    setFilters((prev) => ({ ...prev, duration: dur }));
    onFilterChange();
  };

  const handlePreferenceChange = (pref: string) => {
    setFilters((prev) => ({ ...prev, preference: pref }));
    onFilterChange();
  };

  const clearAllFilters = () => {
    setFilters({
      search: "",
      theme: "all",
      region: "all",
      maxBudget: 40000,
      duration: "all",
      preference: "all",
    });
    onFilterChange();
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.theme !== "all" ||
    filters.region !== "all" ||
    filters.maxBudget < 40000 ||
    filters.duration !== "all" ||
    (filters.preference && filters.preference !== "all");

  return (
    <div className="sticky top-16 sm:top-20 z-30 w-full transition-all duration-200">
      <div className="bg-white/95 backdrop-blur-md border-y sm:border border-[#EADFC7] shadow-md sm:rounded-3xl max-w-7xl mx-auto p-3.5 sm:p-5">
        {/* Top Controls Row */}
        <div className="flex items-center justify-between gap-3 flex-wrap lg:flex-nowrap">
          {/* Instant Search Field */}
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="w-4 h-4 text-brand-brown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by package, state or spot..."
              className="w-full pl-10 pr-8 py-2.5 rounded-full bg-brand-bg border border-[#EADFC7] text-xs sm:text-sm text-[#2B2410] focus:outline-none focus:ring-2 focus:ring-[#F5B700] focus:border-transparent placeholder:text-brand-brown-muted/70"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-gray-400 hover:text-gray-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Theme Horizontal Pill Chips (Desktop & Tablet) */}
          <div className="hidden md:flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none flex-1 max-w-2xl">
            {themeConfigs.map((t) => {
              const Icon = t.icon;
              const isSelected = filters.theme === t.name;
              const count = themeCounts[t.name] || 0;

              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => handleThemeToggle(t.name)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                    isSelected
                      ? "bg-[#2B2410] text-[#F5B700] shadow-sm scale-105"
                      : "bg-brand-bg text-[#2B2410] hover:bg-brand-cream border border-[#EADFC7]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? "bg-[#F5B700] text-[#2B2410]" : "bg-black/5 text-[#2B2410]/70"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Action Controls: Filter Drawer Toggle, View Mode & Advanced */}
          <div className="flex items-center gap-2">
            {/* Advanced Filters Dropdown Toggle */}
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors ${
                showAdvanced || filters.region !== "all" || filters.maxBudget < 40000 || filters.duration !== "all"
                  ? "bg-[#FFF3C4] border-[#F5B700] text-[#2B2410]"
                  : "bg-white border-[#EADFC7] text-[#2B2410] hover:bg-brand-cream"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showAdvanced ? "rotate-180" : ""}`}
              />
            </button>

            {/* Mobile Sheet Trigger */}
            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-[#F5B700] text-[#2B2410] shadow-sm"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters ({totalResults})</span>
            </button>

            {/* View Mode Toggle: Grid vs List */}
            <div className="hidden sm:inline-flex items-center bg-brand-bg p-1 rounded-full border border-[#EADFC7]">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === "grid" ? "bg-white text-[#2B2410] shadow-sm" : "text-gray-400 hover:text-gray-700"
                }`}
                title="Grid View"
                aria-label="Grid view"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === "list" ? "bg-white text-[#2B2410] shadow-sm" : "text-gray-400 hover:text-gray-700"
                }`}
                title="List View"
                aria-label="List view"
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Advanced Filters Drawer (Region, Budget Slider, Duration, Preference) */}
        {showAdvanced && (
          <div className="mt-4 pt-4 border-t border-[#EADFC7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-in fade-in duration-200">
            {/* 1. Region Selector */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted mb-1.5">
                Region
              </label>
              <select
                value={filters.region}
                onChange={(e) => handleRegionChange(e.target.value)}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-xl px-3 py-2 text-xs font-semibold text-[#2B2410] focus:ring-2 focus:ring-[#F5B700]"
              >
                {regionList.map((r) => (
                  <option key={r} value={r}>
                    {r === "all" ? "All Indian Regions" : r}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Budget Slider */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted mb-1.5">
                <span>Max Budget / Person</span>
                <span className="font-serif font-black text-[#2B2410] text-xs">
                  {filters.maxBudget >= 40000 ? "Any Budget" : `Up to ₹${filters.maxBudget.toLocaleString("en-IN")}`}
                </span>
              </div>
              <input
                type="range"
                min={10000}
                max={40000}
                step={2000}
                value={filters.maxBudget}
                onChange={(e) => handleBudgetChange(Number(e.target.value))}
                className="w-full accent-[#F5B700] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-brand-brown-muted mt-1">
                <span>₹10,000</span>
                <span>₹25,000</span>
                <span>₹40,000+</span>
              </div>
            </div>

            {/* 3. Duration Selector */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted mb-1.5">
                Trip Duration
              </label>
              <select
                value={filters.duration}
                onChange={(e) => handleDurationChange(e.target.value)}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-xl px-3 py-2 text-xs font-semibold text-[#2B2410] focus:ring-2 focus:ring-[#F5B700]"
              >
                <option value="all">Any Duration</option>
                <option value="2to3">Weekend (2–3 Days)</option>
                <option value="4to5">Short Break (4–5 Days)</option>
                <option value="6to7">Classic Holiday (6–7 Days)</option>
                <option value="8plus">Extended (8+ Days)</option>
              </select>
            </div>

            {/* 4. Traveller Preference */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted mb-1.5">
                Traveller Preference
              </label>
              <select
                value={filters.preference || "all"}
                onChange={(e) => handlePreferenceChange(e.target.value)}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-xl px-3 py-2 text-xs font-semibold text-[#2B2410] focus:ring-2 focus:ring-[#F5B700]"
              >
                {preferenceOptions.map((p) => (
                  <option key={p} value={p}>
                    {p === "all" ? "All Preferences & Diets" : p}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Active Filter Chips & Live Count Row */}
        {hasActiveFilters && (
          <div className="mt-3 pt-3 border-t border-[#EADFC7]/60 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-brand-brown-muted mr-1">
                Active Filters:
              </span>

              {filters.search && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-cream border border-[#F5B700]/50 text-xs font-semibold text-[#2B2410]">
                  <span>&quot;{filters.search}&quot;</span>
                  <button onClick={() => handleSearchChange("")} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {filters.theme !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-cream border border-[#F5B700]/50 text-xs font-semibold text-[#2B2410]">
                  <span>Theme: {filters.theme}</span>
                  <button onClick={() => handleThemeToggle(filters.theme)} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {filters.region !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-cream border border-[#F5B700]/50 text-xs font-semibold text-[#2B2410]">
                  <span>Region: {filters.region}</span>
                  <button onClick={() => handleRegionChange("all")} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {filters.maxBudget < 40000 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-cream border border-[#F5B700]/50 text-xs font-semibold text-[#2B2410]">
                  <span>Under ₹{filters.maxBudget.toLocaleString("en-IN")}</span>
                  <button onClick={() => handleBudgetChange(40000)} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {filters.duration !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-cream border border-[#F5B700]/50 text-xs font-semibold text-[#2B2410]">
                  <span>Duration Filter</span>
                  <button onClick={() => handleDurationChange("all")} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {filters.preference && filters.preference !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-cream border border-[#F5B700]/50 text-xs font-semibold text-[#2B2410]">
                  <span>{filters.preference}</span>
                  <button onClick={() => handlePreferenceChange("all")} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-800 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear All</span>
            </button>
          </div>
        )}
      </div>

      {/* Mobile Bottom Sheet Filters Modal */}
      {mobileSheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-sm md:hidden">
          <div className="w-full bg-white rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto space-y-6 animate-in slide-in-from-bottom duration-300">
            {/* Sheet Handle */}
            <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto" />

            <div className="flex items-center justify-between pb-3 border-b border-[#EADFC7]">
              <div>
                <h3 className="font-serif font-black text-xl text-[#2B2410]">Filter Packages</h3>
                <p className="text-xs text-brand-brown-muted">{totalResults} matching journeys</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="p-1 rounded-full text-[#2B2410] hover:bg-brand-cream"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Themes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown-muted mb-2">
                Travel Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {themeConfigs.map((t) => {
                  const Icon = t.icon;
                  const isSelected = filters.theme === t.name;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => handleThemeToggle(t.name)}
                      className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold border transition-colors ${
                        isSelected
                          ? "bg-[#2B2410] text-[#F5B700] border-[#2B2410]"
                          : "bg-brand-bg text-[#2B2410] border-[#EADFC7]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{t.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Region */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown-muted mb-2">
                Destination Region
              </label>
              <select
                value={filters.region}
                onChange={(e) => handleRegionChange(e.target.value)}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-xl p-3 text-xs font-bold text-[#2B2410]"
              >
                {regionList.map((r) => (
                  <option key={r} value={r}>
                    {r === "all" ? "All Indian Regions" : r}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile Budget */}
            <div>
              <div className="flex justify-between text-xs font-bold text-[#2B2410] mb-2">
                <span>Max Budget per person</span>
                <span>{filters.maxBudget >= 40000 ? "Any Budget" : `₹${filters.maxBudget.toLocaleString("en-IN")}`}</span>
              </div>
              <input
                type="range"
                min={10000}
                max={40000}
                step={2000}
                value={filters.maxBudget}
                onChange={(e) => handleBudgetChange(Number(e.target.value))}
                className="w-full accent-[#F5B700]"
              />
            </div>

            {/* Mobile Duration */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown-muted mb-2">
                Trip Duration
              </label>
              <select
                value={filters.duration}
                onChange={(e) => handleDurationChange(e.target.value)}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-xl p-3 text-xs font-bold text-[#2B2410]"
              >
                <option value="all">Any Duration</option>
                <option value="2to3">Weekend (2–3 Days)</option>
                <option value="4to5">Short Break (4–5 Days)</option>
                <option value="6to7">Classic Holiday (6–7 Days)</option>
                <option value="8plus">Extended (8+ Days)</option>
              </select>
            </div>

            {/* Mobile Traveller Preference */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown-muted mb-2">
                Traveller Preference & Diets
              </label>
              <select
                value={filters.preference || "all"}
                onChange={(e) => handlePreferenceChange(e.target.value)}
                className="w-full bg-brand-bg border border-[#EADFC7] rounded-xl p-3 text-xs font-bold text-[#2B2410]"
              >
                {preferenceOptions.map((p) => (
                  <option key={p} value={p}>
                    {p === "all" ? "All Preferences & Diets" : p}
                  </option>
                ))}
              </select>
            </div>

            {/* Apply & Reset Buttons */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={clearAllFilters}
                className="flex-1 py-3 rounded-full border border-[#EADFC7] text-xs font-bold text-[#2B2410] hover:bg-brand-cream"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="flex-[2] py-3 rounded-full bg-[#F5B700] text-[#2B2410] text-xs font-black shadow-md"
              >
                Apply ({totalResults} Results)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

