import { Toaster } from "@/components/ui/sonner";
import { Bot, Home, ShieldAlert, Smartphone, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useReducer, useState } from "react";
import {
  initialHarmfulApps,
  initialSpamReports,
  initialUserStats,
} from "./data/mockData";
import { getShieldBotResponse } from "./lib/shieldbot";
import { AppScannerPage } from "./pages/AppScannerPage";
import { ChatPage } from "./pages/ChatPage";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";
import { SpamCheckPage } from "./pages/SpamCheckPage";
import type {
  ActiveTab,
  ChatMessage,
  HarmfulApp,
  SpamReport,
  UserStats,
} from "./types";

// ── State types ────────────────────────────────────────────────────────────────

type State = {
  spamReports: SpamReport[];
  harmfulApps: HarmfulApp[];
  chatMessages: ChatMessage[];
  userStats: UserStats;
  nextSpamId: number;
  nextAppId: number;
  nextMsgId: number;
};

type Action =
  | {
      type: "ADD_SPAM_REPORT";
      payload: Omit<
        SpamReport,
        "id" | "upvotes" | "downvotes" | "timestamp" | "reportedBy"
      >;
    }
  | { type: "VOTE_SPAM"; id: number; direction: "up" | "down" }
  | {
      type: "ADD_HARMFUL_APP";
      payload: Omit<
        HarmfulApp,
        "id" | "upvotes" | "downvotes" | "timestamp" | "reportedBy"
      >;
    }
  | { type: "VOTE_APP"; id: number; direction: "up" | "down" }
  | { type: "ADD_CHAT_MESSAGE"; content: string; role: "user" | "bot" };

// ── Reducer ────────────────────────────────────────────────────────────────────

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_SPAM_REPORT":
      return {
        ...state,
        spamReports: [
          {
            ...action.payload,
            id: state.nextSpamId,
            upvotes: 0,
            downvotes: 0,
            timestamp: Date.now(),
            reportedBy: "You",
          },
          ...state.spamReports,
        ],
        nextSpamId: state.nextSpamId + 1,
        userStats: {
          ...state.userStats,
          reportsCount: state.userStats.reportsCount + 1,
          safetyScore: state.userStats.safetyScore + 10,
        },
      };

    case "VOTE_SPAM":
      return {
        ...state,
        spamReports: state.spamReports.map((r) =>
          r.id === action.id
            ? {
                ...r,
                upvotes: action.direction === "up" ? r.upvotes + 1 : r.upvotes,
                downvotes:
                  action.direction === "down" ? r.downvotes + 1 : r.downvotes,
              }
            : r,
        ),
      };

    case "ADD_HARMFUL_APP":
      return {
        ...state,
        harmfulApps: [
          {
            ...action.payload,
            id: state.nextAppId,
            upvotes: 0,
            downvotes: 0,
            timestamp: Date.now(),
            reportedBy: "You",
          },
          ...state.harmfulApps,
        ],
        nextAppId: state.nextAppId + 1,
        userStats: {
          ...state.userStats,
          reportsCount: state.userStats.reportsCount + 1,
          safetyScore: state.userStats.safetyScore + 10,
        },
      };

    case "VOTE_APP":
      return {
        ...state,
        harmfulApps: state.harmfulApps.map((a) =>
          a.id === action.id
            ? {
                ...a,
                upvotes: action.direction === "up" ? a.upvotes + 1 : a.upvotes,
                downvotes:
                  action.direction === "down" ? a.downvotes + 1 : a.downvotes,
              }
            : a,
        ),
      };

    case "ADD_CHAT_MESSAGE":
      return {
        ...state,
        chatMessages: [
          ...state.chatMessages,
          {
            id: state.nextMsgId,
            role: action.role,
            content: action.content,
            timestamp: Date.now(),
          },
        ],
        nextMsgId: state.nextMsgId + 1,
      };

    default:
      return state;
  }
}

// ── Initial state ──────────────────────────────────────────────────────────────

const WELCOME_MESSAGE: ChatMessage = {
  id: 1,
  role: "bot",
  content:
    "Hello! I'm ShieldBot 🛡️, your AI security assistant powered by ShieldAI community intelligence. Ask me about phishing, malware, passwords, scams, or any security topic — I'm here to keep you safe online!",
  timestamp: Date.now() - 1000,
};

const initialState: State = {
  spamReports: initialSpamReports,
  harmfulApps: initialHarmfulApps,
  chatMessages: [WELCOME_MESSAGE],
  userStats: initialUserStats,
  nextSpamId: initialSpamReports.length + 1,
  nextAppId: initialHarmfulApps.length + 1,
  nextMsgId: 2,
};

// ── Nav config ─────────────────────────────────────────────────────────────────

const NAV_ITEMS: Array<{
  id: ActiveTab;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "home", label: "Home", Icon: Home },
  { id: "spam", label: "Spam", Icon: ShieldAlert },
  { id: "scanner", label: "Scanner", Icon: Smartphone },
  { id: "chat", label: "ShieldBot", Icon: Bot },
  { id: "profile", label: "Profile", Icon: User },
];

// ── App ────────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [state, dispatch] = useReducer(reducer, initialState);

  function handleSendMessage(content: string) {
    dispatch({ type: "ADD_CHAT_MESSAGE", content, role: "user" });
    setTimeout(() => {
      const botResponse = getShieldBotResponse(content);
      dispatch({ type: "ADD_CHAT_MESSAGE", content: botResponse, role: "bot" });
    }, 900);
  }

  const pageContent = {
    home: (
      <HomePage
        spamReports={state.spamReports}
        harmfulApps={state.harmfulApps}
      />
    ),
    spam: (
      <SpamCheckPage
        spamReports={state.spamReports}
        onAddReport={(payload) =>
          dispatch({ type: "ADD_SPAM_REPORT", payload })
        }
        onVote={(id, direction) =>
          dispatch({ type: "VOTE_SPAM", id, direction })
        }
      />
    ),
    scanner: (
      <AppScannerPage
        harmfulApps={state.harmfulApps}
        onAddApp={(payload) => dispatch({ type: "ADD_HARMFUL_APP", payload })}
        onVote={(id, direction) =>
          dispatch({ type: "VOTE_APP", id, direction })
        }
      />
    ),
    chat: (
      <ChatPage
        messages={state.chatMessages}
        onSendMessage={handleSendMessage}
      />
    ),
    profile: <ProfilePage userStats={state.userStats} />,
  };

  return (
    <div className="fixed inset-0 bg-background flex flex-col max-w-md mx-auto">
      {/* Main content area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="min-h-full"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {pageContent[activeTab]}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom navigation */}
      <nav className="flex-shrink-0 bg-card/95 backdrop-blur-lg border-t border-border">
        <div className="flex items-stretch">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex-1 flex flex-col items-center justify-center py-2.5 gap-1 transition-all relative ${
                  isActive
                    ? "text-neon"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                aria-label={label}
                aria-current={isActive ? "page" : undefined}
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-neon-cyan glow-cyan"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <Icon
                  className={`w-5 h-5 transition-transform ${isActive ? "scale-110" : "scale-100"}`}
                />
                <span className="text-[10px] font-mono tracking-wider">
                  {label.toUpperCase()}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <Toaster
        theme="dark"
        position="top-center"
        toastOptions={{
          style: {
            background: "oklch(0.15 0.025 235)",
            border: "1px solid oklch(0.22 0.04 235)",
            color: "oklch(0.93 0.015 220)",
          },
        }}
      />
    </div>
  );
}
