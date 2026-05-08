import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", type = "button", ...props },
  ref
) {
  const variants = {
    primary: "bg-brand-pink text-white hover:bg-[#a91144] active:scale-[0.98]",
    secondary: "bg-brand-ink text-white hover:bg-brand-ink/90 active:scale-[0.98]",
    ghost: "bg-transparent text-brand-ink hover:bg-brand-rose/45",
    outline: "border-2 border-brand-pink bg-white text-brand-pink hover:bg-brand-rose/30"
  };

  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-3 rounded-2xl px-6 text-base font-black transition duration-200 disabled:cursor-not-allowed disabled:opacity-55",
        variants[variant],
        className
      )}
      {...props}
    />
  );
});
