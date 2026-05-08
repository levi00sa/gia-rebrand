"use client";

import { useSearchParams } from "next/navigation";
import { ReportShell } from "@/components/report/report-shell";

export function ReportPageClient() {
  const searchParams = useSearchParams();
  const profile = searchParams.get("profile") ?? "@janesocials";

  return <ReportShell profile={profile} />;
}
