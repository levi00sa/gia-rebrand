import { Card } from "@/components/ui/card";
import { recommendations } from "@/lib/report-data";

export function Recommendations() {
  return (
    <Card className="p-6 sm:p-8">
      <h2 className="text-xl font-black text-brand-ink">Post Recommendations</h2>
      <div className="mt-5 grid gap-4">
        {recommendations.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-sm">
              <div className="flex gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-rose text-brand-pink">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-black text-brand-ink">{item.title}</h3>
                  <p className="mt-1 text-sm font-semibold leading-5 text-slate-500">{item.detail}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Card>
  );
}
