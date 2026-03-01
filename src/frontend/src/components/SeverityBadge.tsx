import type { Severity } from "../types";

interface SeverityBadgeProps {
  severity: Severity;
  className?: string;
}

const severityConfig = {
  critical: {
    label: "CRITICAL",
    className: "bg-severity-critical border border-[oklch(0.62_0.24_25_/_0.4)]",
  },
  high: {
    label: "HIGH",
    className: "bg-severity-high border border-[oklch(0.7_0.2_50_/_0.4)]",
  },
  medium: {
    label: "MEDIUM",
    className: "bg-severity-medium border border-[oklch(0.82_0.18_85_/_0.4)]",
  },
  low: {
    label: "LOW",
    className: "bg-severity-low border border-[oklch(0.72_0.18_145_/_0.4)]",
  },
};

export function SeverityBadge({
  severity,
  className = "",
}: SeverityBadgeProps) {
  const config = severityConfig[severity];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-bold tracking-wider ${config.className} ${className}`}
    >
      {config.label}
    </span>
  );
}

export function getSeverityTextClass(severity: Severity): string {
  return {
    critical: "severity-critical",
    high: "severity-high",
    medium: "severity-medium",
    low: "severity-low",
  }[severity];
}
