import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold transition-[background-color,color,border-color,transform,opacity] duration-[var(--motion-quick)] ease-[var(--ease-out)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  {
    variants: {
      variant: {
        primary: "bg-gradient-to-br from-[#2a62ee] to-[#2447c2] text-white shadow-md shadow-accent/30 hover:brightness-110",
        secondary: "border border-accent/25 bg-accent-soft text-accent hover:bg-paper-deep",
        success: "bg-ok text-white shadow-md shadow-ok/30 hover:brightness-110",
        danger: "bg-danger text-white shadow-md shadow-danger/30 hover:brightness-110",
        ghost: "text-ink hover:bg-paper-deep",
        quiet: "text-muted hover:text-ink",
      },
      size: {
        md: "h-11 rounded-full px-4 text-sm",
        lg: "h-12 rounded-full px-5 text-base",
        icon: "size-11 rounded-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
