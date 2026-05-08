"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { demographics } from "@/lib/report-data";

export function AudienceChart() {
  const [tab, setTab] = useState("age");

  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-black text-slate-600">Audience demographics</h2>
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { label: "Age & Gender", value: "age" },
            { label: "Ethnicity", value: "ethnicity" }
          ]}
        />
      </div>
      <div className="min-h-[290px] overflow-x-auto">
        {tab === "age" ? <AgeGenderChart /> : <EthnicityPreview />}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-bold text-slate-500">
        <span className="rounded-full border border-slate-200 bg-white px-4 py-2">
          <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#058BE5]" />
          Male, 33.3%
        </span>
        <span className="rounded-full border border-slate-200 bg-white px-4 py-2">
          <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#E846D3]" />
          Female, 66.7%
        </span>
        <span>Adults - 53%</span>
      </div>
    </Card>
  );
}

function AgeGenderChart() {
  const max = 40;

  return (
    <div className="relative min-w-[760px] pb-8 pl-14 pt-4">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-bold text-slate-400">% of Audience</div>
      {[0, 20, 40].map((tick) => (
        <div key={tick} className="relative h-[95px] border-t border-slate-200">
          <span className="absolute -left-10 -top-2 text-xs font-bold text-slate-400">{tick}%</span>
        </div>
      ))}
      <div className="absolute bottom-8 left-14 right-0 flex items-end justify-between">
        {demographics.map((item) => (
          <div key={item.age} className="flex w-20 flex-col items-center gap-2">
            <div className="flex h-[260px] items-end gap-2">
              <Bar value={item.male} max={max} color="#058BE5" />
              <Bar value={item.female} max={max} color="#E846D3" />
            </div>
            <span className="text-xs font-bold text-slate-400">{item.age}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  const height = Math.max(2, (value / max) * 260);

  return (
    <div className="relative w-5 rounded-t-md" style={{ height, backgroundColor: color }}>
      {value > 0 ? (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-2 py-1 text-[11px] font-black text-slate-500">
          {value < 1 ? "<1" : value}%
        </span>
      ) : null}
    </div>
  );
}

function EthnicityPreview() {
  return (
    <div className="grid min-h-[270px] place-items-center rounded-2xl bg-slate-50 text-center">
      <div>
        <p className="text-3xl font-black text-brand-ink">Diverse, urban-leaning audience</p>
        <p className="mt-2 text-sm font-semibold text-slate-500">Ethnicity splits will populate when the connected data source includes consented demographic reporting.</p>
      </div>
    </div>
  );
}
