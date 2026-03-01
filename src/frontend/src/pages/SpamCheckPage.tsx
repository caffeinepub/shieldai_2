import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertTriangle,
  CheckCircle2,
  Globe,
  Mail,
  Phone,
  Plus,
  Search,
  ShieldAlert,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ReportTypeBadge } from "../components/ReportTypeBadge";
import { SeverityBadge } from "../components/SeverityBadge";
import { formatRelativeTime } from "../lib/formatters";
import type { ReportType, Severity, SpamReport } from "../types";

interface SpamCheckPageProps {
  spamReports: SpamReport[];
  onAddReport: (
    report: Omit<
      SpamReport,
      "id" | "upvotes" | "downvotes" | "timestamp" | "reportedBy"
    >,
  ) => void;
  onVote: (id: number, direction: "up" | "down") => void;
}

export function SpamCheckPage({
  spamReports,
  onAddReport,
  onVote,
}: SpamCheckPageProps) {
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    reportType: "phone" as ReportType,
    value: "",
    category: "phishing",
    severity: "medium" as Severity,
  });

  const searchResults = query.trim()
    ? spamReports.filter(
        (r) =>
          r.value.toLowerCase().includes(query.toLowerCase()) ||
          r.category.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  const hasSearched = query.trim().length > 0;

  function handleSubmit() {
    if (!form.value.trim()) {
      toast.error("Please enter a value to report");
      return;
    }
    onAddReport(form);
    setDialogOpen(false);
    setForm({
      reportType: "phone",
      value: "",
      category: "phishing",
      severity: "medium",
    });
    toast.success(
      "Spam report submitted! Thank you for protecting the community 🛡️",
    );
  }

  return (
    <div className="flex flex-col min-h-full px-4 py-5">
      {/* Header */}
      <motion.div
        className="mb-5"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <ShieldAlert className="w-5 h-5 text-neon" />
          <h1 className="font-display font-bold text-xl tracking-tight">
            Spam Checker
          </h1>
        </div>
        <p className="text-xs text-muted-foreground">
          Check phone numbers, emails, or URLs against community reports
        </p>
      </motion.div>

      {/* Search bar */}
      <motion.div
        className="relative mb-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Enter phone number, email, or URL..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 bg-card border-border font-mono text-sm focus-visible:ring-neon-cyan"
        />
      </motion.div>

      {/* Search results */}
      <AnimatePresence mode="wait">
        {hasSearched && (
          <motion.div
            key="results"
            className="mb-5"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {searchResults.length > 0 ? (
              <div>
                <p className="text-xs font-mono text-muted-foreground mb-2">
                  {searchResults.length} RESULT
                  {searchResults.length !== 1 ? "S" : ""} FOUND
                </p>
                <div className="space-y-2">
                  {searchResults.map((report) => (
                    <SpamReportCard
                      key={report.id}
                      report={report}
                      onVote={onVote}
                      highlight
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="card-glass rounded-lg p-4 flex items-center gap-3 border border-[oklch(0.72_0.18_145_/_0.4)]">
                <CheckCircle2 className="w-8 h-8 text-[oklch(0.72_0.18_145)] flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-[oklch(0.72_0.18_145)]">
                    No threats found
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    This looks safe — not in our community database
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report button */}
      <motion.div
        className="mb-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="w-full bg-primary/20 border border-primary/40 text-primary hover:bg-primary/30 hover:border-primary/60 transition-all"
              variant="outline"
            >
              <Plus className="w-4 h-4 mr-2" />
              Report New Spam
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="font-display flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[oklch(0.82_0.18_85)]" />
                Report Spam
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div>
                <Label className="text-xs font-mono text-muted-foreground mb-1.5 block tracking-wider">
                  TYPE
                </Label>
                <Select
                  value={form.reportType}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, reportType: v as ReportType }))
                  }
                >
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="phone">
                      <span className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5" />
                        Phone Number
                      </span>
                    </SelectItem>
                    <SelectItem value="email">
                      <span className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5" />
                        Email Address
                      </span>
                    </SelectItem>
                    <SelectItem value="url">
                      <span className="flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5" />
                        URL / Website
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-mono text-muted-foreground mb-1.5 block tracking-wider">
                  VALUE
                </Label>
                <Input
                  placeholder={
                    form.reportType === "phone"
                      ? "+1-555-000-0000"
                      : form.reportType === "email"
                        ? "spam@example.com"
                        : "https://example.com"
                  }
                  value={form.value}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, value: e.target.value }))
                  }
                  className="bg-secondary border-border font-mono text-sm"
                />
              </div>

              <div>
                <Label className="text-xs font-mono text-muted-foreground mb-1.5 block tracking-wider">
                  CATEGORY
                </Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}
                >
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="phishing">Phishing</SelectItem>
                    <SelectItem value="telemarketing">Telemarketing</SelectItem>
                    <SelectItem value="scam">Scam</SelectItem>
                    <SelectItem value="robocall">Robocall</SelectItem>
                    <SelectItem value="malware">Malware</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-mono text-muted-foreground mb-1.5 block tracking-wider">
                  SEVERITY
                </Label>
                <Select
                  value={form.severity}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, severity: v as Severity }))
                  }
                >
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handleSubmit}
              >
                Submit Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* All reports */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-xs font-mono text-muted-foreground mb-3 tracking-wider">
          ALL COMMUNITY REPORTS ({spamReports.length})
        </p>
        <div className="space-y-2">
          {spamReports.map((report, idx) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * idx + 0.3 }}
            >
              <SpamReportCard report={report} onVote={onVote} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function SpamReportCard({
  report,
  onVote,
  highlight,
}: {
  report: SpamReport;
  onVote: (id: number, dir: "up" | "down") => void;
  highlight?: boolean;
}) {
  return (
    <div
      className={`card-glass rounded-lg p-3 ${
        highlight ? "ring-1 ring-neon-cyan/40" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <ReportTypeBadge type={report.reportType} />
            <SeverityBadge severity={report.severity} />
            <span className="text-[10px] font-mono text-muted-foreground capitalize px-1.5 py-0.5 rounded bg-muted/40">
              {report.category}
            </span>
          </div>
          <p className="font-mono text-sm text-foreground break-all leading-tight">
            {report.value}
          </p>
          <p className="text-[11px] text-muted-foreground mt-1">
            by {report.reportedBy} · {formatRelativeTime(report.timestamp)}
          </p>
        </div>
        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <button
            type="button"
            onClick={() => onVote(report.id, "up")}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs font-mono text-[oklch(0.72_0.18_145)] hover:bg-[oklch(0.72_0.18_145_/_0.15)] transition-colors"
          >
            <ThumbsUp className="w-3 h-3" />
            {report.upvotes}
          </button>
          <button
            type="button"
            onClick={() => onVote(report.id, "down")}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs font-mono text-muted-foreground hover:bg-muted/30 transition-colors"
          >
            <ThumbsDown className="w-3 h-3" />
            {report.downvotes}
          </button>
        </div>
      </div>
    </div>
  );
}
