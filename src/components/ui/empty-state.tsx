import { SearchX } from "lucide-react";

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-ink/20 bg-white/70 p-8 text-center">
      <SearchX className="h-10 w-10 text-brand-pink" aria-hidden="true" />
      <h3 className="mt-4 text-xl font-black text-brand-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm font-semibold text-slate-500">{detail}</p>
    </div>
  );
}
