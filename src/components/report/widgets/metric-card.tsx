import { Card } from "@/components/ui/card";

export function MetricCard({ label, value, status, helper }: { label: string; value: string; status?: string; helper: string }) {
  return (
    <Card className="flex min-h-[160px] flex-col justify-between p-6 sm:p-8">
      <p className="text-2xl font-bold text-slate-500">{label}</p>
      <div className="flex items-end justify-between gap-4">
        <p className="text-[44px] font-black leading-none text-brand-ink sm:text-[52px]">{value}</p>
        {status ? (
          <div className="pb-1 text-left">
            <p className="inline-flex items-center gap-2 text-sm font-black text-brand-ink">
              <span className="h-4 w-4 rounded-full bg-[#72B879]" />
              {status}
            </p>
            <p className="mt-1 text-[10px] font-bold text-slate-400">{helper}</p>
          </div>
        ) : null}
      </div>
      {!status ? <p className="text-sm font-bold text-slate-400">{helper}</p> : null}
    </Card>
  );
}
