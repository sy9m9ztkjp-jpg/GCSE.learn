import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Slush buttons: fully round pills with a 1px black outline and no shadow.
 * The filled CTA is black (never blue); violet is the secondary CTA. A small
 * scale on press gives feedback. Minimum 44px tall (UI/UX Pro Max).
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-bold tracking-[0.03em] select-none " +
    "border border-line transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] " +
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:active:translate-y-0 [&_svg]:size-5 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-ink hover:bg-primary/85",
        secondary: "bg-surface text-ink hover:bg-surface-2",
        violet: "bg-violet text-violet-ink hover:bg-violet/90",
        subject: "bg-subject text-on-subject hover:brightness-105",
        volt: "bg-volt text-volt-ink hover:brightness-105",
        ghost: "border-transparent bg-transparent text-ink hover:bg-surface-2 active:scale-100",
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
