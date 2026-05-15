import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "muted";
  className?: string;
}

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-xs font-medium tracking-wider uppercase px-2 py-0.5 rounded-full",
        {
          "bg-primary text-white": variant === "default",
          "border border-border text-muted": variant === "outline",
          "bg-border text-muted": variant === "muted",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
