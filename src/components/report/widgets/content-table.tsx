import { Card } from "@/components/ui/card";
import { contentRows } from "@/lib/report-data";

export function ContentTable() {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-slate-200 px-6 py-5 sm:px-8">
        <h2 className="text-xl font-black text-brand-ink">Content Signals</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-8 py-4">Format</th>
              <th className="px-8 py-4">Fit Score</th>
              <th className="px-8 py-4">30d Change</th>
            </tr>
          </thead>
          <tbody>
            {contentRows.map((row) => {
              const Icon = row.icon;
              return (
                <tr key={row.label} className="border-t border-slate-100">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3 font-black text-brand-ink">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-rose text-brand-pink">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      {row.label}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 rounded-full bg-slate-200">
                        <div className="h-full rounded-full bg-brand-pink" style={{ width: `${row.score}%` }} />
                      </div>
                      <span className="font-black">{row.score}</span>
                    </div>
                  </td>
                  <td className={`px-8 py-5 font-black ${row.change.startsWith("+") ? "text-emerald-600" : "text-slate-400"}`}>{row.change}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
