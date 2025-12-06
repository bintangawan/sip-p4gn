import React, { useId } from "react";
import { cn } from "../../utils/cn";

const Input = React.forwardRef(
  ({ label, error, className, id, type = "text", ...props }, ref) => {
    // FIX: Menggunakan useId() agar stabil dan 'pure'
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <div className="w-full space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-slate-700"
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          className={cn(
            "w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400",
            "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all duration-200",
            error &&
              "border-red-500 focus:ring-red-200 focus:border-red-500 bg-red-50",
            className
          )}
          {...props}
        />

        {error && <p className="text-sm text-red-500 animate-pulse">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
