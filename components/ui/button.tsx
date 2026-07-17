import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-40 disabled:pointer-events-none relative overflow-hidden group",
  {
    variants: {
      variant: {
        primary:
          "bg-charcoal text-cream border border-charcoal hover:text-charcoal hover:border-gold",
        secondary:
          "bg-transparent text-charcoal border border-grey-subtle hover:bg-black/5 hover:border-charcoal",
        ghost: "bg-transparent text-charcoal hover:bg-black/5",
        gold: "bg-gold text-charcoal border border-gold hover:bg-gold-hover",
      },
      size: {
        default: "px-9 py-4",
        sm: "px-6 py-2.5 text-xs",
        lg: "px-12 py-5 text-base",
        icon: "w-12 h-12",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] -z-10" />
        )}
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
