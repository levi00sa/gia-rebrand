"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Tabs({
  tabs,
  value,
  onChange
}: {
  tabs: { label: string; value: string; content?: ReactNode }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <div className="inline-flex rounded-md bg-slate-100 p-1" role="tablist" aria-label="Report view">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={value === tab.value}
            className={cn(
              "rounded px-4 py-2 text-sm font-black transition",
              value === tab.value ? "bg-white text-brand-ink shadow-sm" : "text-slate-500 hover:text-brand-ink"
            )}
            onClick={() => onChange(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
