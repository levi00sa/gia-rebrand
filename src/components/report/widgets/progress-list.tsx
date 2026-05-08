import { Info } from "lucide-react";
import { Card } from "@/components/ui/card";

type Row = {
  label: string;
  value: string;
  percent: number;
  color: string;
};

export function ProgressList({ title, rows, compact = false }: { title: string; rows: Row[]; compact?: boolean }) {
  return (
    <Card className="min-h-[290px] p-7 sm:p-10">
      <h2 className="flex items-center gap-2 text-base font-black text-slate-600">
        {title}
        <Info className="h-4 w-4 text-slate-300" aria-hidden="true" />
      </h2>
      <div className="mt-5 grid gap-4">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="mb-1 flex items-center justify-between gap-3 text-sm font-semibold text-slate-600">
              <span>{row.label}</span>
              <span className="shrink-0 text-right">
                {!compact && row.value ? <span className="mr-7 text-slate-400">{row.value}</span> : null}
                <strong>{row.percent.toFixed(compact ? 1 : 1)}%</strong>
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200">
              <div className="h-full rounded-full" style={{ width: `${row.percent}%`, backgroundColor: row.color }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
