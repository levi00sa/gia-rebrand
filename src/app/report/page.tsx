import { ReportShell } from "@/components/report/report-shell";

type ReportPageProps = {
  searchParams: {
    profile?: string;
  };
};

export default function ReportPage({ searchParams }: ReportPageProps) {
  return <ReportShell profile={searchParams.profile ?? "@janesocials"} />;
}
