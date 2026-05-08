export function LoadingOverlay({ label }: { label: string }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-white/82 backdrop-blur-sm" role="status" aria-live="polite">
      <div className="gia-card w-[min(90vw,420px)] p-8 text-center shadow-soft">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-rose">
          <div className="h-9 w-9 animate-spin rounded-full border-[5px] border-brand-pink border-t-transparent" />
        </div>
        <p className="mt-5 text-xl font-black text-brand-ink">{label}</p>
        <p className="mt-2 text-sm font-bold text-slate-500">Reading audience signals and content patterns...</p>
      </div>
    </div>
  );
}
