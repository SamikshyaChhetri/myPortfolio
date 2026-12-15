// Moving Border — adapted from Aceternity UI (ui.aceternity.com/components/moving-border)
// A light runs continuously around the element's border.
import { cn } from "@/lib/utils";
import { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type Props<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  duration?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function MovingBorder<T extends ElementType = "button">({
  as,
  children,
  className,
  innerClassName,
  duration = 4,
  ...rest
}: Props<T>) {
  const Comp = (as || "button") as ElementType;
  return (
    <Comp
      className={cn(
        "group relative inline-flex overflow-hidden rounded-md p-px",
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden
        style={{ animationDuration: `${duration}s` }}
        className="absolute inset-[-1000%] animate-spin bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_70%,rgb(var(--emerald-400))_85%,rgb(var(--emerald-300))_90%,transparent_100%)]"
      />
      <span
        className={cn(
          "relative inline-flex h-full w-full items-center justify-center gap-2 rounded-[5px]",
          innerClassName,
        )}
      >
        {children}
      </span>
    </Comp>
  );
}
