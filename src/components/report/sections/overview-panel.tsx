"use client";

import { useEffect, useState } from "react";
import { MetricCard } from "@/components/report/widgets/metric-card";
import { AudienceChart } from "@/components/report/widgets/audience-chart";
import { ProgressList } from "@/components/report/widgets/progress-list";
import { Recommendations } from "@/components/report/widgets/recommendations";
import { ContentTable } from "@/components/report/widgets/content-table";
import { Skeleton } from "@/components/ui/skeleton";
import { countryRows, languageRows, metricCards } from "@/lib/report-data";

export function OverviewPanel() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 550);
    return () => window.clearTimeout(timeout);
  }, []);

  if (loading) {
    return <OverviewSkeleton />;
  }

  return (
    <div className="grid gap-8">
      <div className="grid gap-6 lg:grid-cols-3">
        {metricCards.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>
      <div className="grid gap-8 xl:grid-cols-2">
        <ProgressList title="Countries" rows={countryRows} />
        <ProgressList title="Languages" rows={languageRows.map((row) => ({ ...row, value: "", color: "#FF4E2D" }))} compact />
      </div>
      <AudienceChart />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <ContentTable />
        <Recommendations />
      </div>
    </div>
  );
}

function OverviewSkeleton() {
  return (
    <div className="grid gap-8" aria-label="Loading overview">
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
      </div>
      <div className="grid gap-8 xl:grid-cols-2">
        <Skeleton className="h-[290px]" />
        <Skeleton className="h-[290px]" />
      </div>
      <Skeleton className="h-[360px]" />
    </div>
  );
}
