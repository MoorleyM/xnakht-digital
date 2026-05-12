import * as React from "react";
import { cn } from "@/lib/utils";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  as?: "section" | "div" | "article";
  spacing?: "sm" | "md" | "lg";
};

const spacing = {
  sm: "py-16 sm:py-20",
  md: "py-20 sm:py-28",
  lg: "py-24 sm:py-32",
};

export function Section({
  as: Tag = "section",
  spacing: spacingKey = "md",
  className,
  ...props
}: SectionProps) {
  return <Tag className={cn(spacing[spacingKey], className)} {...props} />;
}

type EyebrowProps = React.HTMLAttributes<HTMLDivElement>;
export function Eyebrow({ className, ...props }: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--muted))] px-3 py-1 text-xs font-medium text-[hsl(var(--muted-foreground))]",
        className,
      )}
      {...props}
    />
  );
}

type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  as: Tag = "h2",
  className,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl",
        className,
      )}
      {...props}
    />
  );
}

export function SectionSubheading({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "mt-4 text-pretty text-base text-[hsl(var(--muted-foreground))] sm:text-lg",
        className,
      )}
      {...props}
    />
  );
}
