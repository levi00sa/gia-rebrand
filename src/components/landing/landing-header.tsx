"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { GiaLogo } from "@/components/brand/gia-logo";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "How it Works", href: "#how-it-works" },
  { label: "About GIA", href: "#about" },
  { label: "Sample Report", href: "#sample-report" }
];

export function LandingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="gia-outline mx-auto max-w-[1510px] rounded-[22px] bg-white px-5 py-5 sm:px-10">
      <div className="flex items-center justify-between gap-6">
        <GiaLogo className="h-[31px] w-[115px]" />
        <nav className="hidden items-center gap-[92px] text-base font-black lg:flex" aria-label="Primary navigation">
          {nav.map((item) => (
            <a key={item.label} href={item.href} className="transition hover:text-brand-pink">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button variant="secondary" className="min-h-[64px] rounded-[14px] px-[68px] text-base" onClick={() => document.querySelector<HTMLInputElement>("#profileUrl")?.focus()}>
            Try GIA
          </Button>
        </div>
        <button className="rounded-2xl p-3 transition hover:bg-brand-rose lg:hidden" aria-label="Open menu" onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>
      {open ? (
        <nav className="mt-6 grid gap-3 border-t-2 border-brand-ink pt-5 text-lg font-black lg:hidden" aria-label="Mobile navigation">
          {nav.map((item) => (
            <a key={item.label} href={item.href} className="rounded-xl px-3 py-3 hover:bg-brand-rose" onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <Button variant="secondary" className="mt-2" onClick={() => document.querySelector<HTMLInputElement>("#profileUrl")?.focus()}>
            Try GIA
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
