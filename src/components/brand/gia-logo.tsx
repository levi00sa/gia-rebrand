import Image from "next/image";
import Link from "next/link";
import { cn, withBasePath } from "@/lib/utils";

type GiaLogoProps = {
  compact?: boolean;
  href?: string;
  variant?: "wordmark" | "script";
  className?: string;
  priority?: boolean;
};

export function GiaLogo({ compact = false, href = "/", variant = "wordmark", className, priority = false }: GiaLogoProps) {
  return (
    <Link href={href} className="inline-flex items-center rounded-xl" aria-label="GIA home">
      <GiaLogoImage
        variant={variant}
        priority={priority}
        className={cn(
          variant === "script"
            ? compact
              ? "h-[56px] w-[114px]"
              : "h-[90px] w-[184px] sm:h-[112px] sm:w-[228px] lg:h-[130px] lg:w-[264px]"
            : compact
              ? "h-[34px] w-[102px]"
              : "h-[44px] w-[132px] sm:h-[52px] sm:w-[156px]",
          className
        )}
      />
    </Link>
  );
}

export function GiaLogoImage({
  variant = "wordmark",
  className,
  priority = false
}: {
  variant?: "wordmark" | "script";
  className?: string;
  priority?: boolean;
}) {
  const isScript = variant === "script";

  return (
    <span className={cn("relative block shrink-0", className)}>
      <Image
        src={withBasePath(isScript ? "/brand/gia-script.png" : "/brand/gia-wordmark.png")}
        alt={isScript ? "Gia" : "GIA"}
        fill
        sizes={isScript ? "(max-width: 640px) 184px, 264px" : "(max-width: 640px) 132px, 156px"}
        className="object-contain"
        priority={priority}
      />
    </span>
  );
}
