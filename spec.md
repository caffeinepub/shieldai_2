# ShieldAI

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- **Spam Blocker Module**: Users can report and check phone numbers, emails, and URLs for spam. Community-driven spam database stored on-chain. Users can add spam reports and vote on existing ones.
- **Harmful App/File Scanner**: Users can enter app names or file names to check against a known harmful database. Community can flag and report dangerous apps/files.
- **AI Chat Assistant (ShieldBot)**: Rule-based + knowledge-base chat interface. Responds to security questions, gives online safety advice, explains threats, and recommends actions. Named "ShieldBot".
- **Threat Intelligence Feed**: Live feed of recently reported spam numbers, harmful apps, and dangerous URLs from the community.
- **Refer & Share System**: Users can share the app link. Referral tracking with leaderboard of top community protectors.
- **User Dashboard**: Personal stats - spam reports made, referrals, safety score.
- **Community Reports**: Crowdsourced threat reports with upvote/downvote system.

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend (Motoko)

**Data Types:**
- `SpamReport`: id, reportType (phone/email/url), value, reportedBy, upvotes, downvotes, timestamp, category, severity
- `HarmfulApp`: id, name, packageName, reason, severity, reportedBy, upvotes, downvotes, timestamp
- `ChatMessage`: id, userId, role (user/bot), content, timestamp
- `UserStats`: userId, reportsSubmitted, referralCount, safetyScore, referredBy
- `Referral`: referrerId, referredUserId, timestamp

**API Functions:**
- `addSpamReport(reportType, value, category, severity)` -> SpamReport
- `getSpamReports()` -> [SpamReport]
- `searchSpam(query)` -> [SpamReport]
- `voteSpamReport(id, isUpvote)` -> SpamReport
- `addHarmfulApp(name, packageName, reason, severity)` -> HarmfulApp
- `getHarmfulApps()` -> [HarmfulApp]
- `searchHarmfulApp(query)` -> [HarmfulApp]
- `voteHarmfulApp(id, isUpvote)` -> HarmfulApp
- `sendMessage(content)` -> ChatMessage (ShieldBot reply)
- `getChatHistory()` -> [ChatMessage]
- `getUserStats()` -> UserStats
- `registerReferral(referralCode)` -> Bool
- `getReferralCode()` -> Text
- `getLeaderboard()` -> [UserStats]
- `getThreatFeed()` -> mixed recent reports

### Frontend

- Landing/Home page with ShieldAI branding and threat feed
- Bottom navigation: Home, Spam Check, App Scanner, AI Chat, Profile
- **Spam Checker page**: input to check phone/email/URL, results with community votes, ability to add new report
- **App Scanner page**: search app name, threat level badge, community reports, ability to flag
- **AI Chat page**: chat UI with ShieldBot avatar, security Q&A
- **Community Feed**: recent threat reports with vote buttons
- **Profile/Dashboard**: personal stats, referral link with copy-to-clipboard, leaderboard
