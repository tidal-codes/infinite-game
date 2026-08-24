import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center",
    "rounded-xl",
    "px-5 py-2.5",
    "text-sm font-semibold",
    "select-none",
    "transition-[transform,box-shadow,background-color]",
    "duration-100 ease-out",
    "cursor-pointer",

    // Accessibility
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-offset-2",

    // Pressed / disabled
    "active:translate-y-1",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "disabled:cursor-not-allowed",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-[#B84A2E] text-white",
          "shadow-[0_5px_0_0_#8F351F]",
          "hover:bg-[#C65335]",
          "active:shadow-[0_1px_0_0_#8F351F]",
          "focus-visible:ring-[#B84A2E]",
        ],

        secondary: [
          "bg-[#FFF3E8] text-[#8C3A26]",
          "border border-[#E8BFA8]",
          "shadow-[0_5px_0_0_#D6A88E]",
          "hover:bg-[#FFEBDD]",
          "active:shadow-[0_1px_0_0_#D6A88E]",
          "focus-visible:ring-[#B84A2E]",
        ],
      },
    },

    defaultVariants: {
      variant: "primary",
    },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, className })}
      {...props}
    />
  );
}
