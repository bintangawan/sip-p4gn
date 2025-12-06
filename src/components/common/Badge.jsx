import React from "react";
import { cn } from "../../utils/cn";

const variants = {
  primary: "bg-blue-100 text-blue-700 border-blue-200",
  success: "bg-emerald-100 text-emerald-700 border-emerald-200", // Untuk "Desa Bersinar"
  warning: "bg-amber-100 text-amber-700 border-amber-200", // Untuk "Waspada"
  danger: "bg-red-100 text-red-700 border-red-200", // Untuk "Bahaya"
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
};

export default function Badge({
  children,
  variant = "primary",
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
