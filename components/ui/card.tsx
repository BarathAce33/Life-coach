import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-2xl border border-grey-subtle bg-white shadow-card transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

export { Card };
