import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../../utils/cn";

export default function Loader({ className, size = "md", text }) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-4">
      <Loader2
        className={cn("animate-spin text-primary", sizes[size], className)}
      />
      {text && (
        <p className="text-sm text-slate-500 font-medium animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
}
