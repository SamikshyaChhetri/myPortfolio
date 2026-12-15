// Grid & Dot backgrounds — adapted from Aceternity UI
// (ui.aceternity.com/components/grid-and-dot-backgrounds)
import { cn } from "@/lib/utils";

const fade =
  "[mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,black_30%,transparent_85%)]";

export const DotBackground = ({ className }: { className?: string }) => (
  <div
    aria-hidden
    className={cn(
      "pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(var(--line),0.17)_1px,transparent_1px)] [background-size:22px_22px]",
      fade,
      className,
    )}
  />
);

export const GridBackground = ({
  className,
  size = 48,
}: {
  className?: string;
  size?: number;
}) => (
  <div
    aria-hidden
    style={{ backgroundSize: `${size}px ${size}px` }}
    className={cn(
      "pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(var(--line),0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(var(--line),0.07)_1px,transparent_1px)]",
      fade,
      className,
    )}
  />
);

/** Soft coloured blob used behind sections for depth. */
export const GlowBlob = ({ className }: { className?: string }) => (
  <div
    aria-hidden
    className={cn(
      "pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-emerald-500/15 blur-[120px]",
      className,
    )}
  />
);
