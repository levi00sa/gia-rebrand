"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingSections } from "@/components/landing/landing-sections";
import { ProfileAnalyzerForm } from "@/components/landing/profile-analyzer-form";
import { LoadingOverlay } from "@/components/ui/loading-overlay";

export default function HomePage() {
  const router = useRouter();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  function handleAnalyze(username: string) {
    setIsAnalyzing(true);
    window.setTimeout(() => {
      router.push(`/report?profile=${encodeURIComponent(username)}`);
    }, 1100);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white px-4 py-5 text-brand-ink sm:px-6">
      <LandingHeader />
      <section
        aria-labelledby="landing-title"
        className="mx-auto mt-5 flex min-h-[690px] w-full max-w-[1510px] flex-col items-center rounded-[34px] bg-brand-cream px-5 py-16 text-center sm:py-[112px]"
      >
        <p className="animate-rise text-sm font-black text-brand-ink/45 sm:text-base">AI analytics tool for TikTok Creators</p>
        <h1
          id="landing-title"
          className="mt-8 max-w-[900px] animate-rise font-bootzy text-[76px] uppercase leading-[0.82] tracking-normal sm:text-[118px] lg:text-[152px]"
        >
          Analyze your TikTok
        </h1>
        <p className="mt-7 max-w-[650px] animate-rise text-base font-bold leading-tight sm:text-lg">
          Paste your TikTok profile link. Get your hook scores, audience signals,
          and next post recommendations, all in one place.
        </p>
        <ProfileAnalyzerForm onAnalyze={handleAnalyze} />
        <p className="mt-9 text-sm font-bold text-brand-ink/45 sm:text-base">
          No login needed &middot; Free &middot; Results in under a minute
        </p>
      </section>
      <LandingSections />
      {isAnalyzing ? <LoadingOverlay label="Analyzing your TikTok profile" /> : null}
    </main>
  );
}
