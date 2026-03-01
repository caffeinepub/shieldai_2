import {
  AlertTriangle,
  Globe,
  Mail,
  Phone,
  Shield,
  Smartphone,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { ReportTypeBadge } from "../components/ReportTypeBadge";
import { SeverityBadge } from "../components/SeverityBadge";
import { formatRelativeTime, truncate } from "../lib/formatters";
import type { HarmfulApp, SpamReport } from "../types";

interface HomePageProps {
  spamReports: SpamReport[];
  harmfulApps: HarmfulApp[];
}

type FeedItem =
  | { kind: "spam"; data: SpamReport }
  | { kind: "app"; data: HarmfulApp };

export function HomePage({ spamReports, harmfulApps }: HomePageProps) {
  const feedItems: FeedItem[] = [
    ...spamReports.map((r) => ({ kind: "spam" as const, data: r })),
    ...harmfulApps.map((a) => ({ kind: "app" as const, data: a })),
  ]
    .sort((a, b) => b.data.timestamp - a.data.timestamp)
    .slice(0, 10);

  const totalReports = spamReports.length + harmfulApps.length;
  const criticalCount = [...spamReports, ...harmfulApps].filter(
    (r) => r.severity === "critical",
  ).length;

  return (
    <div className="flex flex-col min-h-full">
      {/* Hero */}
      <div className="relative overflow-hidden px-4 pt-8 pb-6 grid-bg">
        {/* Glow orb */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "oklch(0.78 0.18 198)" }}
        />

        <motion.div
          className="relative z-10 flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="relative">
              <img
                src="/assets/generated/shieldai-logo-transparent.dim_200x200.png"
                alt="ShieldAI"
                className="w-16 h-16 object-contain"
              />
            </div>
            <div className="text-left">
              <h1 className="font-display text-3xl font-bold text-neon glow-text-cyan tracking-tight">
                ShieldAI
              </h1>
              <p className="text-xs font-mono text-muted-foreground tracking-wider">
                COMMUNITY-POWERED SECURITY
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            Real-time threat intelligence powered by the community. Stay
            protected against spam, malware, and scams.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          className="relative z-10 grid grid-cols-3 gap-2 mt-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <StatCard
            icon={<AlertTriangle className="w-4 h-4" />}
            value={spamReports.length.toString()}
            label="Spam Reports"
            color="text-[oklch(0.82_0.18_85)]"
          />
          <StatCard
            icon={<Smartphone className="w-4 h-4" />}
            value={harmfulApps.length.toString()}
            label="Harmful Apps"
            color="text-severity-high"
          />
          <StatCard
            icon={<Users className="w-4 h-4" />}
            value="5"
            label="Guardians"
            color="text-neon"
          />
        </motion.div>
      </div>

      {/* Threat Feed */}
      <div className="flex-1 px-4 py-4">
        <motion.div
          className="flex items-center gap-2 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          <TrendingUp className="w-4 h-4 text-neon" />
          <h2 className="font-display font-bold text-sm tracking-wider text-foreground">
            LIVE THREAT FEED
          </h2>
          {criticalCount > 0 && (
            <span className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-bold bg-severity-critical animate-pulse-neon">
              {criticalCount} CRITICAL
            </span>
          )}
        </motion.div>

        <div className="space-y-2">
          {feedItems.map((item, idx) => (
            <motion.div
              key={`${item.kind}-${item.data.id}`}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * idx + 0.4, duration: 0.3 }}
            >
              {item.kind === "spam" ? (
                <SpamFeedItem report={item.data} />
              ) : (
                <AppFeedItem app={item.data} />
              )}
            </motion.div>
          ))}
        </div>

        {totalReports === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Shield className="w-12 h-12 text-neon mb-3 opacity-50" />
            <p className="text-muted-foreground text-sm">
              No threats reported yet. You&apos;re safe!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
  color,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: string;
}) {
  return (
    <div className="card-glass rounded-lg p-3 flex flex-col items-center gap-1">
      <span className={`${color}`}>{icon}</span>
      <span className={`font-display font-bold text-xl ${color}`}>{value}</span>
      <span className="text-[10px] font-mono text-muted-foreground tracking-wide text-center leading-tight">
        {label.toUpperCase()}
      </span>
    </div>
  );
}

function SpamFeedItem({ report }: { report: SpamReport }) {
  const TypeIcon =
    report.reportType === "phone"
      ? Phone
      : report.reportType === "email"
        ? Mail
        : Globe;

  return (
    <div className="card-glass rounded-lg p-3 flex items-start gap-3">
      <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-[oklch(0.16_0.025_235)] flex items-center justify-center">
        <TypeIcon className="w-4 h-4 text-neon" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <ReportTypeBadge type={report.reportType} />
          <SeverityBadge severity={report.severity} />
        </div>
        <p className="font-mono text-xs text-foreground truncate font-medium">
          {truncate(report.value, 40)}
        </p>
        <p className="text-[11px] text-muted-foreground mt-0.5 capitalize">
          {report.category} · {report.upvotes} votes ·{" "}
          {formatRelativeTime(report.timestamp)}
        </p>
      </div>
    </div>
  );
}

function AppFeedItem({ app }: { app: HarmfulApp }) {
  return (
    <div className="card-glass rounded-lg p-3 flex items-start gap-3">
      <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-[oklch(0.16_0.025_235)] flex items-center justify-center">
        <Smartphone className="w-4 h-4 text-[oklch(0.7_0.2_50)]" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-bold tracking-wider bg-[oklch(0.7_0.2_50_/_0.15)] border border-[oklch(0.7_0.2_50_/_0.4)] text-[oklch(0.7_0.2_50)]">
            <Smartphone className="w-3 h-3" />
            APP
          </span>
          <SeverityBadge severity={app.severity} />
        </div>
        <p className="font-mono text-xs text-foreground truncate font-medium">
          {app.name}
        </p>
        <p className="text-[11px] text-muted-foreground mt-0.5">
          {truncate(app.reason, 50)} · {app.upvotes} votes ·{" "}
          {formatRelativeTime(app.timestamp)}
        </p>
      </div>
    </div>
  );
}
