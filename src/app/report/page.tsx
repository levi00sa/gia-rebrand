import { Suspense } from "react";
import { ReportPageClient } from "@/app/report/report-page-client";
import { ReportShell } from "@/components/report/report-shell";

export default function ReportPage() {
  return (
    <Suspense fallback={<ReportShell profile="@janesocials" />}>
      <ReportPageClient />
    </Suspense>
  );
}
