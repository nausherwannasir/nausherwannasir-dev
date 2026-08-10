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
        // Same language as the skill pills on the home page.
        "pill",
        active && "bg-red !text-cream",
        as === "button" && "cursor-pointer",
        className
      )}
    >
      {children}
    </Comp>
  );
}
