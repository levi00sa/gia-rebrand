import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeTikTokProfile(value: string) {
  const trimmed = value.trim();
  const match = trimmed.match(/@([A-Za-z0-9._]{2,24})/);
  if (match) {
    return `@${match[1]}`;
  }
  return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
}
