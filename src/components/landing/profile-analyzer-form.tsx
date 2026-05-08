"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { normalizeTikTokProfile } from "@/lib/utils";
import { profileSchema, type ProfileFormValues } from "@/lib/validation";

export function ProfileAnalyzerForm({ onAnalyze }: { onAnalyze: (username: string) => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { profileUrl: "" }
  });

  function onSubmit(values: ProfileFormValues) {
    onAnalyze(normalizeTikTokProfile(values.profileUrl));
  }

  return (
    <form className="mt-10 w-full max-w-[940px]" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="gia-outline flex min-h-[92px] items-center gap-4 rounded-[14px] bg-white px-5 transition focus-within:border-brand-pink focus-within:shadow-soft sm:min-h-[90px] sm:px-8">
        <label className="sr-only" htmlFor="profileUrl">
          TikTok profile link
        </label>
        <input
          id="profileUrl"
          className="min-w-0 flex-1 bg-transparent text-base font-semibold text-brand-ink placeholder:text-brand-ink/18 focus:outline-none sm:text-lg"
          placeholder="https://www.tiktok.com/@sofi.ai_tech"
          autoComplete="url"
          {...register("profileUrl")}
        />
        <Button type="submit" disabled={isSubmitting} className="hidden min-h-[58px] shrink-0 rounded-[10px] px-5 text-base sm:inline-flex">
          Analyze Profile
        </Button>
      </div>
      <Button type="submit" disabled={isSubmitting} className="mt-4 w-full min-h-[58px] rounded-[10px] text-base sm:hidden">
        Analyze Profile
      </Button>
      {errors.profileUrl ? (
        <p className="mt-3 text-left text-sm font-bold text-brand-pink" role="alert">
          {errors.profileUrl.message}
        </p>
      ) : null}
    </form>
  );
}
