import React from "react";
import { cn } from "../../utils/cn";

export default function Card({ children, className, ...props }) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-slate-100 shadow-sm p-6 transition-shadow hover:shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
