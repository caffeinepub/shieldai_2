export type ReportType = "phone" | "email" | "url";
export type Severity = "low" | "medium" | "high" | "critical";

export interface SpamReport {
  id: number;
  reportType: ReportType;
  value: string;
  category: string;
  severity: Severity;
  reportedBy: string;
  upvotes: number;
  downvotes: number;
  timestamp: number;
}

export interface HarmfulApp {
  id: number;
  name: string;
  packageName: string;
  reason: string;
  severity: Severity;
  reportedBy: string;
  upvotes: number;
  downvotes: number;
  timestamp: number;
}

export interface ChatMessage {
  id: number;
  role: "user" | "bot";
  content: string;
  timestamp: number;
}

export interface UserStats {
  reportsCount: number;
  referralCount: number;
  safetyScore: number;
  referralCode: string;
}

export interface LeaderboardEntry {
  userId: string;
  reportsCount: number;
  referralCount: number;
  safetyScore: number;
}

export type ActiveTab = "home" | "spam" | "scanner" | "chat" | "profile";
