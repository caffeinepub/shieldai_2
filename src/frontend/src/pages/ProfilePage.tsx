import { Button } from "@/components/ui/button";
import {
  Copy,
  FileWarning,
  Medal,
  Share2,
  Shield,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { leaderboard } from "../data/mockData";
import type { LeaderboardEntry, UserStats } from "../types";

interface ProfilePageProps {
  userStats: UserStats;
}

export function ProfilePage({ userStats }: ProfilePageProps) {
  const { safetyScore, reportsCount, referralCount, referralCode } = userStats;

  const scoreColor =
    safetyScore >= 400
      ? "text-[oklch(0.72_0.18_145)]"
      : safetyScore >= 200
        ? "text-[oklch(0.82_0.18_85)]"
        : "text-[oklch(0.7_0.2_50)]";

  const scoreGradient =
    safetyScore >= 400
      ? "from-[oklch(0.72_0.18_145_/_0.3)] to-[oklch(0.72_0.18_145_/_0.05)]"
      : safetyScore >= 200
        ? "from-[oklch(0.82_0.18_85_/_0.3)] to-[oklch(0.82_0.18_85_/_0.05)]"
        : "from-[oklch(0.7_0.2_50_/_0.3)] to-[oklch(0.7_0.2_50_/_0.05)]";

  const scoreLabel =
    safetyScore >= 400
      ? "Elite Guardian"
      : safetyScore >= 200
        ? "Active Protector"
        : "Community Member";

  function handleCopyReferral() {
    navigator.clipboard.writeText(referralCode).catch(() => {});
    toast.success("Referral code copied to clipboard!");
  }

  function handleShare() {
    const shareText = `Join ShieldAI — Community-Powered Security Intelligence. Use my referral code ${referralCode} to get started! https://caffeine.ai`;
    if (navigator.share) {
      navigator
        .share({
          title: "ShieldAI",
          text: shareText,
          url: "https://caffeine.ai",
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText).catch(() => {});
      toast.success("Share link copied to clipboard!");
    }
  }

  const referralLink = `https://shieldai.app?ref=${referralCode}`;

  return (
    <div className="flex flex-col min-h-full px-4 py-5">
      {/* Header */}
      <motion.div
        className="mb-5"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <Shield className="w-5 h-5 text-neon" />
          <h1 className="font-display font-bold text-xl tracking-tight">
            Your Dashboard
          </h1>
        </div>
        <p className="text-xs text-muted-foreground">
          Your contribution to community security
        </p>
      </motion.div>

      {/* Safety Score Card */}
      <motion.div
        className={`card-glass rounded-xl p-5 mb-4 bg-gradient-to-br ${scoreGradient}`}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-mono text-muted-foreground tracking-wider mb-1">
              SAFETY SCORE
            </p>
            <div className={`font-display text-5xl font-bold ${scoreColor}`}>
              {safetyScore}
            </div>
            <p className={`text-xs font-mono mt-1 ${scoreColor}`}>
              {scoreLabel}
            </p>
          </div>
          <div
            className={`w-16 h-16 rounded-full border-4 flex items-center justify-center ${scoreColor.replace("text-", "border-")}`}
            style={{ borderColor: "currentColor" }}
          >
            <Star className={`w-7 h-7 ${scoreColor}`} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatPill
            icon={<FileWarning className="w-4 h-4" />}
            value={reportsCount}
            label="Reports Made"
          />
          <StatPill
            icon={<Users className="w-4 h-4" />}
            value={referralCount}
            label="Referrals"
          />
        </div>
      </motion.div>

      {/* Referral Card */}
      <motion.div
        className="card-glass rounded-xl p-4 mb-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Share2 className="w-4 h-4 text-neon" />
          <h2 className="font-display font-bold text-sm tracking-tight">
            Refer & Earn Points
          </h2>
        </div>

        <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
          Share ShieldAI with friends. Every referral earns you +50 safety score
          points and grows the community.
        </p>

        {/* Referral code display */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 bg-secondary rounded-lg px-3 py-2.5 border border-border">
            <p className="text-[10px] font-mono text-muted-foreground tracking-wider mb-0.5">
              YOUR CODE
            </p>
            <p className="font-mono font-bold text-neon text-sm tracking-widest">
              {referralCode}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyReferral}
            className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center text-primary hover:bg-primary/30 transition-colors"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>

        {/* Share link */}
        <div className="bg-secondary rounded-lg px-3 py-2 border border-border mb-3">
          <p className="text-[10px] font-mono text-muted-foreground tracking-wider mb-0.5">
            REFERRAL LINK
          </p>
          <p className="font-mono text-xs text-muted-foreground truncate">
            {referralLink}
          </p>
        </div>

        <Button
          className="w-full bg-primary text-primary-foreground hover:bg-primary/80 font-semibold"
          onClick={handleShare}
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share ShieldAI
        </Button>
      </motion.div>

      {/* Leaderboard */}
      <motion.div
        className="card-glass rounded-xl p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-4 h-4 text-[oklch(0.82_0.18_85)]" />
          <h2 className="font-display font-bold text-sm tracking-tight">
            Top Community Protectors
          </h2>
        </div>

        <div className="space-y-2">
          {leaderboard.map((entry, idx) => (
            <LeaderboardRow key={entry.userId} entry={entry} rank={idx + 1} />
          ))}
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        className="mt-6 pb-2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-[11px] text-muted-foreground">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon hover:underline"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </p>
      </motion.footer>
    </div>
  );
}

function StatPill({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
}) {
  return (
    <div className="bg-background/40 rounded-lg px-3 py-2 flex items-center gap-2">
      <span className="text-neon">{icon}</span>
      <div>
        <p className="font-display font-bold text-lg leading-none text-foreground">
          {value}
        </p>
        <p className="text-[10px] font-mono text-muted-foreground tracking-wide">
          {label.toUpperCase()}
        </p>
      </div>
    </div>
  );
}

function LeaderboardRow({
  entry,
  rank,
}: {
  entry: LeaderboardEntry;
  rank: number;
}) {
  const rankColors = [
    "text-[oklch(0.82_0.18_85)] bg-[oklch(0.82_0.18_85_/_0.15)]",
    "text-[oklch(0.75_0.05_220)] bg-[oklch(0.75_0.05_220_/_0.15)]",
    "text-[oklch(0.7_0.2_50)] bg-[oklch(0.7_0.2_50_/_0.15)]",
  ];
  const rankColorClass =
    rankColors[rank - 1] ?? "text-muted-foreground bg-muted/30";

  const rankIcon =
    rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : null;

  return (
    <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-muted/20 transition-colors">
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold flex-shrink-0 ${rankColorClass}`}
      >
        {rankIcon ?? rank}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-foreground truncate">
          {entry.userId}
        </p>
        <p className="text-[11px] font-mono text-muted-foreground">
          {entry.reportsCount} reports · {entry.referralCount} referrals
        </p>
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        <Medal className="w-3.5 h-3.5 text-neon" />
        <span className="font-display font-bold text-sm text-neon">
          {entry.safetyScore}
        </span>
      </div>
    </div>
  );
}
