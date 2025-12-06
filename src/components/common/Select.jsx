import React, { useId } from "react";
import { cn } from "../../utils/cn";
import { ChevronDown } from "lucide-react";

const Select = React.forwardRef(
  ({ label, error, className, children, id, ...props }, ref) => {
    // FIX: Menggunakan useId() agar stabil dan 'pure'
    const generatedId = useId();
    const selectId = id || generatedId;

    return (
      <div className="w-full space-y-2 relative">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-slate-700"
          >
            {label}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              "w-full appearance-none px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900",
              "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all duration-200 pr-10",
              error &&
                "border-red-500 focus:ring-red-200 focus:border-red-500 bg-red-50",
              className
            )}
            {...props}
          >
            {children}
          </select>

          {/* Custom Chevron Icon */}
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  }
);

Select.displayName = "Select";
export default Select;
