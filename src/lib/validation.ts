import { z } from "zod";

export const profileSchema = z.object({
  profileUrl: z
    .string()
    .trim()
    .min(1, "Paste a TikTok profile link to continue.")
    .refine(
      (value) => /^(https?:\/\/)?(www\.)?tiktok\.com\/@[\w.]{2,24}\/?$|^@?[\w.]{2,24}$/.test(value),
      "Use a valid TikTok profile URL or username."
    )
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
