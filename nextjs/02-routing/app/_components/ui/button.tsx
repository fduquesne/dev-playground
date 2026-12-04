import { ComponentPropsWithoutRef } from "react";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "secondary";
}

export default function Button({ variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={`px-4 py-2 rounded-lg font-semibold cursor-pointer ${variant === "primary" ? "bg-indigo-400 text-neutral-900" : "border border-neutral-700"}`}
      {...props}
    >
      {props.children}
    </button>
  );
}
