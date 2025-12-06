import React from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "../../utils/cn";
import Card from "../common/Card";

const colorVariants = {
  primary: "bg-blue-50 text-blue-600",
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-red-50 text-red-600",
};

const trendColors = {
  up: "text-red-600", // Naik biasanya buruk untuk kasus narkoba
  down: "text-emerald-600", // Turun biasanya baik
  neutral: "text-slate-500",
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend, // "up", "down", "neutral"
  trendValue, // string, misal "12%"
  description,
  variant = "primary",
  className,
}) {
  const TrendIcon =
    trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;

  return (
    <Card
      className={cn(
        "relative overflow-hidden group hover:shadow-lg transition-all duration-300",
        className
      )}
    >
      <div className="flex justify-between items-start">
        {/* Info Section */}
        <div className="space-y-4">
          <p className="text-sm font-medium text-slate-500 tracking-wide uppercase">
            {title}
          </p>

          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">
              {value}
            </h3>
          </div>

          {/* Trend Indicator */}
          {(trendValue || description) && (
            <div className="flex items-center gap-2 text-sm">
              {trendValue && (
                <span
                  className={cn(
                    "inline-flex items-center font-medium",
                    trendColors[trend] || trendColors.neutral
                  )}
                >
                  <TrendIcon className="w-4 h-4 mr-1" />
                  {trendValue}
                </span>
              )}
              {description && (
                <span className="text-slate-400 truncate max-w-[150px]">
                  {description}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Icon Section */}
        <div
          className={cn(
            "p-3 rounded-xl transition-transform group-hover:scale-110 duration-300",
            colorVariants[variant]
          )}
        >
          {Icon && <Icon className="w-6 h-6" strokeWidth={2.5} />}
        </div>
      </div>

      {/* Dekorasi Background Halus */}
      <div className="absolute -bottom-4 -right-4 opacity-[0.03] transform rotate-12 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
        {Icon && <Icon className="w-32 h-32 text-slate-900" />}
      </div>
    </Card>
  );
}
