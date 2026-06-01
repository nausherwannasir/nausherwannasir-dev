import { cn } from "@/lib/utils";

export function Tag({
  children,
  active = false,
  as = "span",
  className,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  as?: "span" | "button";
  className?: string;
  onClick?: () => void;
}) {
  const Comp = as as any;
  return (
    <Comp
      onClick={onClick}
      className={cn(
        "inline-flex items-center font-mono text-[11px] uppercase tracking-[0.12em] px-3 py-1.5 rounded-full border transition-colors duration-300",
        active
          ? "bg-accent text-black border-accent"
          : "border-border text-muted hover:text-text hover:border-faint",
        as === "button" && "cursor-pointer",
        className
      )}
    >
      {children}
    </Comp>
  );
}
