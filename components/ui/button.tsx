import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * The "pressed" button: a 2px outline sitting on a 4px offset shadow that
 * collapses to 0 when pressed, so taps feel physical. Minimum 44px tall
 * (UI/UX Pro Max, Touch & Interaction).
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-display font-semibold select-none " +
    "border-2 border-line transition-[transform,box-shadow,background-color] duration-150 ease-out " +
    "shadow-press active:translate-y-1 active:shadow-none " +
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:active:translate-y-0 [&_svg]:size-5 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-ink hover:brightness-110",
        secondary: "bg-surface text-ink hover:bg-surface-2",
        subject: "bg-subject text-on-subject hover:brightness-105",
        volt: "bg-volt text-volt-ink hover:brightness-105",
        ghost: "border-transparent shadow-none bg-transparent text-ink hover:bg-surface-2 active:translate-y-0",
      },
      size: {
        sm: "h-11 px-4 text-sm rounded-full",
        md: "h-12 px-5 text-base rounded-full",
        lg: "h-14 px-7 text-lg rounded-full",
        icon: "size-11 rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render as the child element (e.g. a Next.js <Link>) instead of <button>. */
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";

export { buttonVariants };
