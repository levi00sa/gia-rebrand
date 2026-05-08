"use client";

import { Download, Menu, Share2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { GiaLogo } from "@/components/brand/gia-logo";
import { OverviewPanel } from "@/components/report/sections/overview-panel";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { navItems } from "@/lib/report-data";
import { normalizeTikTokProfile } from "@/lib/utils";

export function ReportShell({ profile }: { profile: string }) {
  const [active, setActive] = useState("Overview");
  const [navOpen, setNavOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const { showToast } = useToast();
  const username = useMemo(() => normalizeTikTokProfile(profile), [profile]);

  function handleDownload() {
    setIsDownloading(true);
    window.setTimeout(() => {
      setIsDownloading(false);
      showToast("PDF export prepared for download.");
    }, 850);
  }

  function handleShare() {
    setShareOpen(true);
  }

  return (
    <main className="min-h-screen bg-brand-cream text-brand-ink">
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[340px] border-r-2 border-black bg-white px-6 py-14 xl:block">
        <GiaLogo compact href="/" />
        <ReportNav active={active} onChange={setActive} />
      </aside>

      <div className="xl:pl-[340px]">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b-2 border-black bg-brand-cream/95 px-4 py-4 backdrop-blur md:px-8 xl:border-b-0 xl:px-12 xl:py-14">
          <button className="rounded-xl bg-white p-3 shadow-sm xl:hidden" aria-label="Open report navigation" onClick={() => setNavOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>
          <div className="hidden xl:block" />
          <div className="flex flex-1 items-center justify-end gap-3">
            <Button className="min-h-[64px] rounded-[16px] px-5 text-lg sm:px-8 sm:text-2xl" disabled={isDownloading} onClick={handleDownload}>
              <Download className="h-6 w-6" aria-hidden="true" />
              <span className="hidden sm:inline">{isDownloading ? "Preparing..." : "Download PDF"}</span>
              <span className="sm:hidden">PDF</span>
            </Button>
            <Button variant="outline" className="min-h-[64px] rounded-[16px] px-5 text-lg sm:px-8 sm:text-2xl" onClick={handleShare}>
              <Share2 className="h-6 w-6" aria-hidden="true" />
              <span className="hidden sm:inline">Share</span>
            </Button>
          </div>
        </header>

        <section className="mx-auto w-full max-w-[1560px] px-4 pb-12 pt-6 md:px-8 xl:px-12 xl:pt-0">
          <div className="mb-4 inline-flex min-h-[68px] min-w-[260px] items-center rounded-[18px] border-2 border-black bg-white px-5 text-2xl font-black">
            {username}
          </div>
          {active === "Overview" ? <OverviewPanel /> : <EmptyState title={`${active} is ready for data`} detail="This section is wired into the report shell and ready for the next analytics endpoint." />}
        </section>
      </div>

      {navOpen ? (
        <div className="fixed inset-0 z-50 bg-brand-ink/30 xl:hidden">
          <button className="absolute inset-0 cursor-default" aria-label="Close report navigation" onClick={() => setNavOpen(false)} />
          <aside className="relative h-full w-[min(86vw,360px)] border-r-2 border-black bg-white px-6 py-8 shadow-soft">
            <div className="flex items-center justify-between">
              <GiaLogo compact href="/" />
              <button className="rounded-xl p-2 hover:bg-brand-rose" aria-label="Close report navigation" onClick={() => setNavOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <ReportNav
              active={active}
              onChange={(item) => {
                setActive(item);
                setNavOpen(false);
              }}
            />
          </aside>
        </div>
      ) : null}

      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} username={username} />
    </main>
  );
}

function ReportNav({ active, onChange }: { active: string; onChange: (item: string) => void }) {
  return (
    <nav className="mt-16 grid gap-4 text-[24px] font-black" aria-label="Report sections">
      {navItems.map((item) => (
        <button
          key={item}
          type="button"
          className={`rounded-[16px] px-8 py-4 text-left transition ${
            active === item ? "bg-brand-rose text-brand-ink" : "hover:bg-brand-rose/50"
          }`}
          aria-current={active === item ? "page" : undefined}
          onClick={() => onChange(item)}
        >
          {item}
        </button>
      ))}
    </nav>
  );
}

function ShareModal({ open, onClose, username }: { open: boolean; onClose: () => void; username: string }) {
  const { showToast } = useToast();
  const shareUrl = `https://gia.example/report/${username.replace("@", "")}`;

  function copyLink() {
    navigator.clipboard?.writeText(shareUrl);
    showToast("Share link copied.");
    onClose();
  }

  return (
    <Modal title="Share report" open={open} onClose={onClose}>
      <p className="text-sm font-semibold text-slate-500">Send this read-only report link to your team or collaborators.</p>
      <div className="mt-4 rounded-2xl border-2 border-brand-ink/15 bg-slate-50 px-4 py-3 text-sm font-bold text-brand-ink">{shareUrl}</div>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={copyLink}>Copy link</Button>
      </div>
    </Modal>
  );
}
