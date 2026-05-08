import { BarChart3, Heart, LineChart, MessageCircle, Sparkles, TrendingUp, Users } from "lucide-react";

export const navItems = ["Overview", "Audience", "Growth", "Engagement", "Value", "Content", "Mentions", "Post Recommendations"];

export const metricCards = [
  { label: "Videos Analyzed", value: "30", helper: "Hook, pacing, comments, and visual signals reviewed" },
  { label: "Best Engagement Rate", value: "7.64%", helper: "Top video: routine content angle" },
  { label: "Highest Views", value: "35.4K", status: "Good", helper: "Top table row outperformed the set" }
];

export const countryRows = [
  { label: "United States", value: "631.7K", percent: 52.6, color: "#665CFF" },
  { label: "Canada", value: "130.1K", percent: 10.8, color: "#00C6A2" },
  { label: "Philippines", value: "106.7K", percent: 8.9, color: "#183D75" },
  { label: "United Kingdom", value: "44.5K", percent: 3.7, color: "#FFB000" },
  { label: "Malaysia", value: "32.8K", percent: 2.7, color: "#EB48CE" },
  { label: "Other", value: "", percent: 21.2, color: "#7688A0" }
];

export const languageRows = [
  { label: "English", percent: 95.4 },
  { label: "French", percent: 1.0 },
  { label: "Spanish", percent: 0.9 },
  { label: "German", percent: 0.7 },
  { label: "Portuguese", percent: 0.4 }
];

export const demographics = [
  { age: "13-17", male: 11, female: 22 },
  { age: "18-24", male: 15, female: 32 },
  { age: "25-34", male: 5, female: 10 },
  { age: "35-44", male: 2, female: 1 },
  { age: "45-54", male: 1, female: 0.5 },
  { age: "55-64", male: 0, female: 0 },
  { age: "65+", male: 0, female: 0 }
];

export const recommendations = [
  { icon: Sparkles, title: "Open with a relatable money problem", detail: "The strongest videos quickly name a familiar concern before promising a practical solution." },
  { icon: TrendingUp, title: "Keep #PengPoi hooks direct", detail: "Controversy, relatability, and tutorial hooks scored 8/10 across the sample pages." },
  { icon: MessageCircle, title: "Use comments as validation cues", detail: "Top comments show agreement, which suggests the topic resonates and can support follow-up posts." }
];

export const contentRows = [
  { icon: BarChart3, label: "Routine / #Peng angle", score: 94, change: "7.64%" },
  { icon: Heart, label: "Simple actions hook", score: 88, change: "6.80%" },
  { icon: LineChart, label: "Tutorial / preparation", score: 84, change: "6.76%" },
  { icon: Users, label: "Relatability / price control", score: 78, change: "5.37%" }
];
