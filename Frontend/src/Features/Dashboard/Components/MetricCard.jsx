import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function MetricCard({
  title,
  value,
  unit = "",
  subtitle = "",
  icon = null,
  trend = null,
  progress = null,
}) {
  return (
    <div className="dashboard-metric flex h-full flex-col rounded-2xl border p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="dashboard-metric-muted mb-2 text-xs font-semibold">
            {title}
          </p>

          <div className="flex items-end gap-1.5 flex-wrap">
            <span className="text-[2rem] font-bold leading-none tracking-tight tabular-nums sm:text-[2.3rem]">
              {value !== null && value !== undefined ? value : "—"}
            </span>
            {unit && (
              <span className="dashboard-metric-muted pb-0.5 text-xs font-medium">
                {unit}
              </span>
            )}
          </div>
        </div>

        {icon && (
          <div
            className="dashboard-metric-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            aria-hidden="true"
          >
            {icon}
          </div>
        )}
      </div>

      {progress !== null && progress !== undefined && (
        <div className="relative mt-4 w-full">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#59718a]/20">
            <div
              className="h-full rounded-full bg-[#59718a] dark:bg-[#a8bfd3]"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-auto pt-3">
        <div className="dashboard-metric-footer flex items-end justify-between gap-2 border-t pt-2.5">
          <span className="dashboard-metric-muted min-w-0 text-xs">
            {subtitle}
          </span>

          {trend && (
            <div
              className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${
                trend.positive
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                  : "border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-300"
              }`}
            >
              {trend.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{trend.value}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

