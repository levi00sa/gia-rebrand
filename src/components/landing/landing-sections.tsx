"use client";

import Image from "next/image";
import Link from "next/link";
import { BarChart3, Brain, Clock3, MessageCircleHeart, MousePointer2, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { withBasePath } from "@/lib/utils";

const howItWorks = [
  {
    key: "paste",
    label: "Paste",
    title: "Paste your profile link",
    detail:
      "Start with a TikTok profile URL. GIA reads the public signals around your audience, posting rhythm, and content performance.",
    preview: "profile"
  },
  {
    key: "analyze",
    label: "Analyze",
    title: "Analyze your content signals",
    detail:
      "GIA looks for hook strength, engagement patterns, audience quality, sentiment, and formats that are already working.",
    preview: "analytics"
  },
  {
    key: "plan",
    label: "Plan",
    title: "Plan your next post",
    detail:
      "Turn the report into clear next steps: what to post, what to avoid, and which ideas deserve another test.",
    preview: "plan"
  }
];

const creators = [
  "Janesocials",
  "Marie",
  "Nicole",
  "Megan",
  "Chen",
  "Alex",
  "Francine",
  "Janine",
  "Sofi"
];

const testimonials = [
  {
    quote: "Our TikTok marketing strategy transformed overnight.",
    detail:
      "GIA helped us understand which creator signals mattered and what content deserved more budget."
  },
  {
    quote: "GIA is our go-to platform for analyzing our TikTok videos.",
    detail:
      "The report makes it easy to explain performance to creative, growth, and brand teams."
  },
  {
    quote: "GIA helped us discover new partnerships.",
    detail:
      "We found audience overlaps and content patterns that made outreach much easier to prioritize."
  }
];

const features = [
  {
    icon: MousePointer2,
    title: "Hook scores that tell the truth",
    detail: "Find out if your opening 3 seconds are pulling people in or losing them every single video."
  },
  {
    icon: Users,
    title: "Know your real audience",
    detail: "See who's actually watching, engaging, and coming back."
  },
  {
    icon: MessageCircleHeart,
    title: "Sentiment, decoded",
    detail: "GIA reads your comments so you don't have to. Know exactly how your audience feels."
  },
  {
    icon: Brain,
    title: "Plan your next post",
    detail: "No more guessing what to post. GIA tells you what's working and what to create next."
  },
  {
    icon: Clock3,
    title: "Results in under a minute",
    detail: "Paste your link. Get your report. No login, no waitlist, no setup."
  },
  {
    icon: BarChart3,
    title: "Data you can understand",
    detail: "No graphs, no jargon, no confusion. GIA talks to you like a friend who knows data."
  }
];

const sampleReports = [
  {
    name: "Jane",
    handle: "@janesocials",
    theme: "#PengPoi money advice",
    videos: "30",
    topViews: "35.4K",
    bestEngagement: "7.64%",
    avgHook: "8/10",
    topHook: "Controversy",
    insight: "Relatable money hooks and direct opinion-led openings perform best."
  }
];

const topSampleReports = sampleReports;
const bottomSampleReports = sampleReports;

export function LandingSections() {
  const [activeStep, setActiveStep] = useState(howItWorks[0]);

  return (
    <>
      <section id="how-it-works" className="mx-[calc(50%-50vw)] scroll-mt-10 bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-[1180px]">
          <p className="text-center text-sm font-black text-brand-ink/45">How It Works</p>
          <div className="mx-auto mt-8 grid h-15 max-w-[380px] grid-cols-3 rounded-xl bg-brand-ink p-1.5">
            {howItWorks.map((step) => (
              <button
                key={step.key}
                type="button"
                className={`rounded-lg px-5 py-3 text-sm font-black transition ${
                  activeStep.key === step.key ? "bg-white text-brand-ink" : "text-white hover:bg-white/10"
                }`}
                onClick={() => setActiveStep(step)}
              >
                {step.label}
              </button>
            ))}
          </div>

          <div className="mt-16 grid min-h-[520px] gap-8 rounded-[20px] bg-brand-pink p-8 text-white md:grid-cols-[0.72fr_1fr] md:p-12">
            <div className="flex max-w-[330px] flex-col justify-center">
              <h2 className="text-[42px] font-black leading-[0.98] tracking-normal sm:text-[48px]">
                {activeStep.title}
              </h2>
              <p className="mt-8 text-sm font-medium leading-5 text-white/85">{activeStep.detail}</p>
            </div>
            <div className="min-h-[360px] overflow-hidden rounded-xl bg-[#F5F2ED] p-5 text-brand-ink shadow-[inset_0_0_0_1px_rgba(25,25,46,0.08)] sm:p-7">
              <HowItWorksPreview type={activeStep.preview} />
            </div>
          </div>
        </div>
      </section>

      <section id="customers" className="mx-[calc(50%-50vw)] bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-[1220px] text-center">
          <p className="text-sm font-black text-brand-ink/45">Customers</p>
          <h2 className="mx-auto mt-6 max-w-[910px] text-[40px] font-black leading-tight text-brand-ink sm:text-[56px]">
            Trusted by 100+ Filipino Creators and 50+ Filipino brands
          </h2>

          <div className="marquee mx-[calc(50%-50vw)] mt-12 py-2 [--marquee-duration:34s]">
            <div className="marquee-track gap-16 px-8">
              {[...creators, ...creators].map((creator, index) => (
                <CreatorPill key={`${creator}-${index}`} creator={creator} index={index} />
              ))}
            </div>
          </div>

          <div className="marquee mx-[calc(50%-50vw)] mt-16 py-2 [--marquee-duration:38s]">
            <div className="marquee-track gap-9 px-8 text-left">
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <TestimonialCard key={`${testimonial.quote}-${index}`} {...testimonial} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-[calc(50%-50vw)] scroll-mt-10 bg-white px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1120px] text-center">
          <p className="text-sm font-black text-brand-ink/45">Why GIA</p>
          <h2 className="mt-6 text-[40px] font-black leading-tight text-brand-ink sm:text-[56px]">Analytics that make sense.</h2>
          <p className="mt-5 text-base font-bold">
            GIA turns your TikTok numbers into <em>real answers.</em>
          </p>

          <div className="mt-32 grid gap-x-24 gap-y-24 text-left md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
              <article key={feature.title}>
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand-rose text-brand-pink">
                  <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={2.4} />
                </span>
                <h3 className="text-base font-black text-brand-ink">{feature.title}</h3>
                <p className="mt-3 text-sm font-medium leading-5 text-brand-ink/65">{feature.detail}</p>
              </article>
              );
            })}
          </div>

          <a href="#profileUrl" className="mt-20 inline-flex">
            <Button variant="secondary" className="min-h-[58px] rounded-xl px-8 text-base">
              Get my free report
            </Button>
          </a>
        </div>
      </section>

      <section id="sample-report" className="mx-[calc(50%-50vw)] scroll-mt-10 overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1260px] text-center">
          <p className="text-sm font-black text-brand-ink/45">Sample Reports</p>
          <h2 className="mx-auto mt-6 max-w-[950px] text-[40px] font-black leading-tight text-brand-ink sm:text-[56px]">
            See what GIA finds in your TikTok.
          </h2>
          <p className="mt-5 text-base font-bold">
            GIA provides clear insights about your content and <em>what to do next.</em>
          </p>
        </div>

        <div className="marquee mt-14 py-2 [--marquee-duration:32s]">
          <div className="marquee-track gap-10 px-[max(1rem,calc((100vw-1260px)/2))]">
            {[...topSampleReports, ...topSampleReports, ...topSampleReports, ...topSampleReports].map((report, index) => (
              <SampleReportCard key={`${report.handle}-${index}-top`} {...report} />
            ))}
          </div>
        </div>
        <div className="marquee mt-8 py-2 [--marquee-duration:36s]">
          <div className="marquee-track marquee-track-right gap-10 px-[max(1rem,calc((100vw-1260px)/2))]">
            {[...bottomSampleReports, ...bottomSampleReports, ...bottomSampleReports, ...bottomSampleReports].map((report, index) => (
              <SampleReportCard key={`${report.handle}-${index}-bottom`} {...report} />
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-[34px] font-black text-brand-ink sm:text-[42px]">Ready to see yours?</h3>
          <a href="#profileUrl" className="mt-7 inline-flex">
            <Button className="min-h-[54px] rounded-xl px-8 text-base">Analyze My TikTok</Button>
          </a>
        </div>
      </section>
    </>
  );
}

function CreatorPill({ creator, index }: { creator: string; index: number }) {
  return (
    <div className="flex shrink-0 items-center gap-3">
      <span
        className="h-12 w-12 rounded-full border-2 border-white shadow-sm"
        style={{ background: avatarBackground(index) }}
        aria-hidden="true"
      />
      <span className="whitespace-nowrap text-sm font-black">@{creator}</span>
    </div>
  );
}

function TestimonialCard({ quote, detail }: { quote: string; detail: string }) {
  return (
    <article className="min-h-[230px] w-[380px] shrink-0 rounded-lg border-2 border-black bg-[#9FD7D8] p-6">
      <h3 className="font-serif text-xl leading-7">&ldquo;{quote}&rdquo;</h3>
      <p className="mt-7 text-sm font-medium leading-5 text-brand-ink/80">{detail}</p>
      <span className="mt-5 block h-9 w-9 rounded-full bg-white" aria-hidden="true" />
    </article>
  );
}

function SampleReportCard({
  name,
  handle,
  theme,
  videos,
  topViews,
  bestEngagement,
  avgHook,
  topHook,
  insight
}: {
  name: string;
  handle: string;
  theme: string;
  videos: string;
  topViews: string;
  bestEngagement: string;
  avgHook: string;
  topHook: string;
  insight: string;
}) {
  return (
    <Link
      href="/report"
      className="flex h-[230px] w-[430px] shrink-0 flex-col justify-between rounded-lg border-2 border-black bg-[#9FD7D8] p-6 text-left transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-sm font-medium">TikTok creator report</p>
          <h3 className="mt-3 text-3xl font-black leading-none">{name}</h3>
          <p className="mt-2 text-sm font-semibold">{handle}</p>
        </div>
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white text-xs font-black text-brand-pink">
          {avgHook}
        </span>
      </div>
      <p className="line-clamp-2 text-sm font-bold leading-5 text-brand-ink/70">{insight}</p>
      <div className="grid grid-cols-4 gap-4">
        <div>
          <p className="text-xs font-bold leading-none text-brand-ink/55">Videos</p>
          <p className="mt-2 text-[24px] font-black leading-none">{videos}</p>
        </div>
        <div>
          <p className="text-xs font-bold leading-none text-brand-ink/55">Top Views</p>
          <p className="mt-2 text-[24px] font-black leading-none">{topViews}</p>
        </div>
        <div>
          <p className="text-xs font-bold leading-none text-brand-ink/55">Best Eng.</p>
          <p className="mt-2 text-[24px] font-black leading-none">{bestEngagement}</p>
        </div>
        <div>
          <p className="text-xs font-bold leading-none text-brand-ink/55">Top Hook</p>
          <p className="mt-2 text-sm font-black leading-none">{topHook}</p>
        </div>
      </div>
      <p className="text-xs font-black uppercase tracking-wide text-brand-ink/50">{theme}</p>
    </Link>
  );
}

function HowItWorksPreview({ type }: { type: string }) {
  if (type === "analytics") {
    return (
      <div className="grid h-full gap-4">
        <div className="rounded-2xl border-2 border-black bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-black uppercase text-brand-ink/40">Live scan</p>
              <h3 className="mt-1 text-2xl font-black">@mariecreates</h3>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">Analyzing</span>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              ["Hook score", "92"],
              ["Engagement", "10.8%"],
              ["Avg. views", "76.1K"]
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-brand-mist p-4">
                <p className="text-xs font-bold text-brand-ink/45">{label}</p>
                <p className="mt-2 text-2xl font-black">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-[0.85fr_1fr]">
          <div className="rounded-2xl border-2 border-black bg-white p-5">
            <p className="text-sm font-black">Audience</p>
            <div className="mt-5 space-y-3">
              {[
                ["Philippines", 72],
                ["United States", 48],
                ["Canada", 26]
              ].map(([label, width]) => (
                <div key={label}>
                  <div className="mb-1 flex justify-between text-xs font-bold">
                    <span>{label}</span>
                    <span>{width}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-brand-pink" style={{ width: `${width}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border-2 border-black bg-white p-5">
            <p className="text-sm font-black">Top content signals</p>
            <div className="mt-5 flex h-28 items-end gap-3">
              {[42, 78, 54, 94, 66, 88, 50].map((height, index) => (
                <span key={index} className="flex-1 rounded-t-lg bg-[#9FD7D8]" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "plan") {
    return (
      <div className="grid h-full gap-4 sm:grid-cols-[0.9fr_1fr]">
        <div className="rounded-2xl border-2 border-black bg-white p-5">
          <p className="text-xs font-black uppercase text-brand-ink/40">Next 7 days</p>
          <h3 className="mt-2 text-2xl font-black">Post Plan</h3>
          <div className="mt-6 space-y-3">
            {[
              ["Mon", "Reply-to-comment video"],
              ["Wed", "3-second hook test"],
              ["Fri", "Creator collab prompt"]
            ].map(([day, task]) => (
              <div key={day} className="flex gap-3 rounded-xl bg-brand-mist p-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-pink text-xs font-black text-white">{day}</span>
                <p className="text-sm font-black leading-5">{task}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border-2 border-black bg-[#9FD7D8] p-5">
          <p className="text-xs font-black uppercase text-brand-ink/50">Recommended angle</p>
          <h3 className="mt-4 text-3xl font-black leading-tight">“I tested this so you don’t have to”</h3>
          <div className="mt-8 rounded-2xl bg-white p-4">
            <p className="text-sm font-black">Why it works</p>
            <p className="mt-2 text-sm font-semibold leading-5 text-brand-ink/65">
              Your audience saves comparison posts 1.8x more often than broad lifestyle clips.
            </p>
          </div>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-black">High saves</span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-black">Strong hook</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid h-full gap-4 sm:grid-cols-[0.85fr_1fr]">
      <div className="rounded-2xl border-2 border-black bg-white p-5">
        <div className="grid h-44 place-items-center rounded-2xl bg-brand-mist">
          <span className="relative h-32 w-32 overflow-hidden rounded-full bg-white shadow-soft ring-2 ring-brand-ink/10">
            <Image src={withBasePath("/brand/sofi-ai-tiktok.jpeg")} alt="Sofi AI" fill sizes="128px" className="object-cover" />
          </span>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <span className="relative h-12 w-12 overflow-hidden rounded-full bg-white ring-2 ring-brand-ink/10">
            <Image src={withBasePath("/brand/sofi-ai-tiktok.jpeg")} alt="Sofi AI" fill sizes="48px" className="object-cover" />
          </span>
          <div>
            <h3 className="text-xl font-black">Sofi AI</h3>
            <p className="text-sm font-bold text-brand-ink/55">@sofi.ai_tech</p>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border-2 border-black bg-white p-5">
        <p className="text-xs font-black uppercase text-brand-ink/40">Profile URL</p>
        <div className="mt-4 rounded-xl border-2 border-brand-ink/15 bg-brand-mist px-4 py-3 text-sm font-black text-brand-ink/65">
          tiktok.com/@sofi.ai_tech
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {[
            ["Followers", "2.2K"],
            ["Videos", "47"],
            ["Likes", "5.3K"],
            ["Niche", "Tech & AI"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-brand-mist p-4">
              <p className="text-xs font-bold text-brand-ink/45">{label}</p>
              <p className="mt-1 text-xl font-black">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-xl bg-brand-pink px-4 py-3 text-center text-sm font-black text-white">
          Ready to analyze
        </div>
      </div>
    </div>
  );
}

function avatarBackground(index: number) {
  const options = [
    "linear-gradient(135deg, #4b0d22, #c67b80 52%, #211827)",
    "linear-gradient(135deg, #efe2d9, #b87560 55%, #10101d)",
    "linear-gradient(135deg, #7d092f, #d79a99 45%, #2d111d)",
    "linear-gradient(135deg, #1c1826, #8b4153 60%, #bf1550)",
    "linear-gradient(135deg, #c9ddd4, #f5eee5 50%, #12121e)",
    "linear-gradient(135deg, #d39b86, #7d3529 55%, #f0d1bd)",
    "linear-gradient(135deg, #11111e, #3d3d4a 50%, #e7c7b5)",
    "linear-gradient(135deg, #efdfd6, #aa7f74 52%, #5b3a37)",
    "linear-gradient(135deg, #500d22, #bf1550 50%, #f0c0c4)"
  ];

  return options[index % options.length];
}
