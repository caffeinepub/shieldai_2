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
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Flag,
  Plus,
  Search,
  Smartphone,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { SeverityBadge } from "../components/SeverityBadge";
import { formatRelativeTime } from "../lib/formatters";
import type { HarmfulApp, Severity } from "../types";

interface AppScannerPageProps {
  harmfulApps: HarmfulApp[];
  onAddApp: (
    app: Omit<
      HarmfulApp,
      "id" | "upvotes" | "downvotes" | "timestamp" | "reportedBy"
    >,
  ) => void;
  onVote: (id: number, direction: "up" | "down") => void;
}

export function AppScannerPage({
  harmfulApps,
  onAddApp,
  onVote,
}: AppScannerPageProps) {
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    packageName: "",
    reason: "",
    severity: "high" as Severity,
  });

  const searchResults = query.trim()
    ? harmfulApps.filter(
        (a) =>
          a.name.toLowerCase().includes(query.toLowerCase()) ||
          a.packageName.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  const hasSearched = query.trim().length > 0;

  function handleSubmit() {
    if (!form.name.trim() || !form.packageName.trim()) {
      toast.error("Please enter app name and package name");
      return;
    }
    onAddApp(form);
    setDialogOpen(false);
    setForm({ name: "", packageName: "", reason: "", severity: "high" });
    toast.success("App flagged! The community will review your report 🛡️");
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
          <Smartphone className="w-5 h-5 text-[oklch(0.7_0.2_50)]" />
          <h1 className="font-display font-bold text-xl tracking-tight">
            App Scanner
          </h1>
        </div>
        <p className="text-xs text-muted-foreground">
          Search app names or package names against our threat database
        </p>
      </motion.div>

      {/* Search */}
      <motion.div
        className="relative mb-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search app name or package (e.g. com.example.app)..."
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
          >
            {searchResults.length > 0 ? (
              <div>
                <p className="text-xs font-mono text-muted-foreground mb-2">
                  {searchResults.length} THREAT
                  {searchResults.length !== 1 ? "S" : ""} FOUND
                </p>
                <div className="space-y-2">
                  {searchResults.map((app) => (
                    <AppCard key={app.id} app={app} onVote={onVote} highlight />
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
                    This app isn&apos;t in our threat database — looks clean!
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flag button */}
      <motion.div
        className="mb-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="w-full bg-[oklch(0.7_0.2_50_/_0.2)] border border-[oklch(0.7_0.2_50_/_0.4)] text-[oklch(0.7_0.2_50)] hover:bg-[oklch(0.7_0.2_50_/_0.3)] transition-all"
              variant="outline"
            >
              <Flag className="w-4 h-4 mr-2" />
              Flag a Dangerous App
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="font-display flex items-center gap-2">
                <Flag className="w-4 h-4 text-[oklch(0.7_0.2_50)]" />
                Flag Dangerous App
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div>
                <Label className="text-xs font-mono text-muted-foreground mb-1.5 block tracking-wider">
                  APP NAME
                </Label>
                <Input
                  placeholder="e.g. FakeWhatsApp"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="bg-secondary border-border"
                />
              </div>

              <div>
                <Label className="text-xs font-mono text-muted-foreground mb-1.5 block tracking-wider">
                  PACKAGE NAME
                </Label>
                <Input
                  placeholder="e.g. com.fake.whatsapp"
                  value={form.packageName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, packageName: e.target.value }))
                  }
                  className="bg-secondary border-border font-mono text-sm"
                />
              </div>

              <div>
                <Label className="text-xs font-mono text-muted-foreground mb-1.5 block tracking-wider">
                  REASON
                </Label>
                <Textarea
                  placeholder="Describe the threat (e.g. steals credentials, contains malware...)"
                  value={form.reason}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, reason: e.target.value }))
                  }
                  className="bg-secondary border-border resize-none"
                  rows={3}
                />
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
                className="w-full bg-[oklch(0.7_0.2_50)] text-white hover:bg-[oklch(0.65_0.2_50)] transition-colors"
                onClick={handleSubmit}
              >
                Submit Flag
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* All flagged apps */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-xs font-mono text-muted-foreground mb-3 tracking-wider">
          FLAGGED APPLICATIONS ({harmfulApps.length})
        </p>
        <div className="space-y-2">
          {harmfulApps.map((app, idx) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * idx + 0.3 }}
            >
              <AppCard app={app} onVote={onVote} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function AppCard({
  app,
  onVote,
  highlight,
}: {
  app: HarmfulApp;
  onVote: (id: number, dir: "up" | "down") => void;
  highlight?: boolean;
}) {
  return (
    <div
      className={`card-glass rounded-lg p-3 ${
        highlight ? "ring-1 ring-[oklch(0.7_0.2_50_/_0.5)]" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className="font-display font-bold text-sm text-foreground">
              {app.name}
            </span>
            <SeverityBadge severity={app.severity} />
          </div>
          <p className="font-mono text-[11px] text-muted-foreground mb-1">
            {app.packageName}
          </p>
          <p className="text-[12px] text-foreground/80 leading-relaxed">
            {app.reason}
          </p>
          <p className="text-[11px] text-muted-foreground mt-1.5">
            by {app.reportedBy} · {formatRelativeTime(app.timestamp)}
          </p>
        </div>
        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <button
            type="button"
            onClick={() => onVote(app.id, "up")}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs font-mono text-[oklch(0.72_0.18_145)] hover:bg-[oklch(0.72_0.18_145_/_0.15)] transition-colors"
          >
            <ThumbsUp className="w-3 h-3" />
            {app.upvotes}
          </button>
          <button
            type="button"
            onClick={() => onVote(app.id, "down")}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs font-mono text-muted-foreground hover:bg-muted/30 transition-colors"
          >
            <ThumbsDown className="w-3 h-3" />
            {app.downvotes}
          </button>
        </div>
      </div>
    </div>
  );
}
