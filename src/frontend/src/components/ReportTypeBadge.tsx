import { Globe, Mail, Phone } from "lucide-react";
import type { ReportType } from "../types";

interface ReportTypeBadgeProps {
  type: ReportType;
}

const typeConfig = {
  phone: {
    label: "PHONE",
    Icon: Phone,
    className:
      "bg-[oklch(0.65_0.15_270_/_0.15)] border border-[oklch(0.65_0.15_270_/_0.4)] text-[oklch(0.75_0.15_270)]",
  },
  email: {
    label: "EMAIL",
    Icon: Mail,
    className:
      "bg-[oklch(0.78_0.18_198_/_0.15)] border border-[oklch(0.78_0.18_198_/_0.4)] text-[oklch(0.82_0.18_198)]",
  },
  url: {
    label: "URL",
    Icon: Globe,
    className:
      "bg-[oklch(0.72_0.18_145_/_0.15)] border border-[oklch(0.72_0.18_145_/_0.4)] text-[oklch(0.72_0.18_145)]",
  },
};

export function ReportTypeBadge({ type }: ReportTypeBadgeProps) {
  const config = typeConfig[type];
  const { Icon } = config;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-bold tracking-wider ${config.className}`}
    >
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
}
