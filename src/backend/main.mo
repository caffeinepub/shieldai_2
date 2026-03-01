import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Queue "mo:core/Queue";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // ===== ACCESS CONTROL =====
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ===== TYPES =====

  public type ReportType = { #phone; #email; #url };
  public type Severity = { #low; #medium; #high; #critical };

  public type SpamReport = {
    id : Nat;
    reportType : ReportType;
    value : Text;
    category : Text;
    severity : Severity;
    reportedBy : Principal;
    upvotes : Nat;
    downvotes : Nat;
    timestamp : Int;
  };

  public type HarmfulApp = {
    id : Nat;
    name : Text;
    packageName : Text;
    reason : Text;
    severity : Severity;
    reportedBy : Principal;
    upvotes : Nat;
    downvotes : Nat;
    timestamp : Int;
  };

  public type ChatMessage = {
    id : Nat;
    role : Text;
    content : Text;
    timestamp : Int;
  };

  public type UserStats = {
    userId : Principal;
    reportsCount : Nat;
    referralCount : Nat;
    safetyScore : Nat;
    referralCode : Text;
  };

  // ===== STATE =====

  var nextSpamId : Nat = 1;
  var nextAppId : Nat = 1;
  var nextMsgId : Nat = 1;

  let spamReports = Queue.empty<SpamReport>();
  let harmfulApps = Queue.empty<HarmfulApp>();
  let chatHistories = Map.empty<Principal, Queue.Queue<ChatMessage>>();
  let userStatsMap = Map.empty<Principal, UserStats>();
  let referralCodeMap = Map.empty<Text, Principal>();

  // ===== HELPERS =====

  func ensureUserStats(caller : Principal) : UserStats {
    switch (userStatsMap.get(caller)) {
      case (?stats) { stats };
      case null {
        let code = generateCode(caller);
        let stats : UserStats = {
          userId = caller;
          reportsCount = 0;
          referralCount = 0;
          safetyScore = 0;
          referralCode = code;
        };
        userStatsMap.add(caller, stats);
        referralCodeMap.add(code, caller);
        stats;
      };
    };
  };

  func generateCode(p : Principal) : Text {
    let t = Time.now();
    let n = t.toText();
    let pText = p.toText();
    let pArr = pText.toArray();
    let nArr = n.toArray();
    let pLen = pArr.size();
    let nLen = nArr.size();
    let p4 = if (pLen >= 4) { pArr.sliceToArray(pLen - 4, pLen) } else { pArr };
    let n4 = if (nLen >= 4) { nArr.sliceToArray(nLen - 4, nLen) } else { nArr };
    Text.fromArray(p4.concat(n4))
  };

  func incrementStats(caller : Principal, addReport : Bool) {
    let stats = ensureUserStats(caller);
    let newReports = if (addReport) { stats.reportsCount + 1 } else { stats.reportsCount };
    let newScore = newReports * 10 + stats.referralCount * 20;
    userStatsMap.add(caller, {
      userId = stats.userId;
      reportsCount = newReports;
      referralCount = stats.referralCount;
      safetyScore = newScore;
      referralCode = stats.referralCode;
    });
  };

  func toLower(s : Text) : Text {
    s.map(func(c : Char) : Char {
      if (c >= 'A' and c <= 'Z') {
        Char.fromNat32(Char.toNat32(c) + 32)
      } else { c }
    })
  };

  func shieldBotReply(msg : Text) : Text {
    let lower = toLower(msg);
    if (lower.contains(#text "phishing")) {
      "Phishing attacks trick you into giving up personal info. Never click suspicious links, always verify the sender email address, and look for HTTPS in URLs."
    } else if (lower.contains(#text "malware") or lower.contains(#text "virus")) {
      "Malware can steal your data or damage your device. Keep software updated, use reputable antivirus, and avoid downloading from untrusted sources."
    } else if (lower.contains(#text "password")) {
      "Use strong unique passwords for every account. A password manager helps. Enable two-factor authentication (2FA) wherever possible."
    } else if (lower.contains(#text "spam")) {
      "Spam can carry phishing links or malware. Never reply to spam, avoid clicking links in unsolicited messages, and report using our Spam Checker."
    } else if (lower.contains(#text "vpn")) {
      "A VPN encrypts your internet connection, protecting you on public Wi-Fi. Choose a reputable no-log VPN provider."
    } else if (lower.contains(#text "scam")) {
      "Scams often create urgency or promise too-good-to-be-true offers. Verify independently before sharing money or personal info."
    } else if (lower.contains(#text "ransomware")) {
      "Ransomware encrypts your files and demands payment. Back up your data regularly, avoid suspicious email attachments, and never pay the ransom if infected."
    } else if (lower.contains(#text "2fa") or lower.contains(#text "authentication")) {
      "Two-factor authentication adds a second security layer. Use an authenticator app rather than SMS for better protection."
    } else if (lower.contains(#text "privacy")) {
      "Protect your privacy by reviewing app permissions, using encrypted messaging apps, avoiding oversharing on social media, and using a VPN on public networks."
    } else if (lower.contains(#text "hello") or lower.contains(#text "hi ") or lower.contains(#text "hey")) {
      "Hello! I am ShieldBot, your AI security assistant. Ask me about phishing, malware, passwords, scams, privacy, or any security topic!"
    } else if (lower.contains(#text "help")) {
      "I can help with: phishing detection, malware prevention, password security, spam reporting, VPN advice, scam awareness, privacy tips, and general online safety."
    } else {
      "Great security question! As a general rule: keep software updated, use strong passwords with 2FA, avoid suspicious links, and report threats to our community database."
    }
  };

  // ===== SPAM REPORTS =====

  public shared ({ caller }) func addSpamReport(reportType : ReportType, value : Text, category : Text, severity : Severity) : async SpamReport {
    let report : SpamReport = {
      id = nextSpamId;
      reportType;
      value;
      category;
      severity;
      reportedBy = caller;
      upvotes = 0;
      downvotes = 0;
      timestamp = Time.now();
    };
    nextSpamId += 1;
    spamReports.pushBack(report);
    incrementStats(caller, true);
    report
  };

  public query func getSpamReports() : async [SpamReport] {
    spamReports.toArray()
  };

  public query func searchSpam(searchQuery : Text) : async [SpamReport] {
    let lower = toLower(searchQuery);
    let all = spamReports.toArray();
    all.filter(func(r : SpamReport) : Bool {
      let val = toLower(r.value);
      val.contains(#text lower)
    })
  };

  public shared func voteSpamReport(id : Nat, isUpvote : Bool) : async ?SpamReport {
    let all = spamReports.toArray();
    spamReports.clear();
    var found : ?SpamReport = null;
    for (r in all.vals()) {
      if (r.id == id) {
        let updated : SpamReport = {
          id = r.id;
          reportType = r.reportType;
          value = r.value;
          category = r.category;
          severity = r.severity;
          reportedBy = r.reportedBy;
          upvotes = if (isUpvote) { r.upvotes + 1 } else { r.upvotes };
          downvotes = if (not isUpvote) { r.downvotes + 1 } else { r.downvotes };
          timestamp = r.timestamp;
        };
        spamReports.pushBack(updated);
        found := ?updated;
      } else {
        spamReports.pushBack(r);
      };
    };
    found
  };

  // ===== HARMFUL APPS =====

  public shared ({ caller }) func addHarmfulApp(name : Text, packageName : Text, reason : Text, severity : Severity) : async HarmfulApp {
    let app : HarmfulApp = {
      id = nextAppId;
      name;
      packageName;
      reason;
      severity;
      reportedBy = caller;
      upvotes = 0;
      downvotes = 0;
      timestamp = Time.now();
    };
    nextAppId += 1;
    harmfulApps.pushBack(app);
    incrementStats(caller, true);
    app
  };

  public query func getHarmfulApps() : async [HarmfulApp] {
    harmfulApps.toArray()
  };

  public query func searchHarmfulApp(searchQuery : Text) : async [HarmfulApp] {
    let lower = toLower(searchQuery);
    let all = harmfulApps.toArray();
    all.filter(func(a : HarmfulApp) : Bool {
      let n = toLower(a.name);
      let p = toLower(a.packageName);
      n.contains(#text lower) or p.contains(#text lower)
    })
  };

  public shared func voteHarmfulApp(id : Nat, isUpvote : Bool) : async ?HarmfulApp {
    let all = harmfulApps.toArray();
    harmfulApps.clear();
    var found : ?HarmfulApp = null;
    for (a in all.vals()) {
      if (a.id == id) {
        let updated : HarmfulApp = {
          id = a.id;
          name = a.name;
          packageName = a.packageName;
          reason = a.reason;
          severity = a.severity;
          reportedBy = a.reportedBy;
          upvotes = if (isUpvote) { a.upvotes + 1 } else { a.upvotes };
          downvotes = if (not isUpvote) { a.downvotes + 1 } else { a.downvotes };
          timestamp = a.timestamp;
        };
        harmfulApps.pushBack(updated);
        found := ?updated;
      } else {
        harmfulApps.pushBack(a);
      };
    };
    found
  };

  // ===== AI CHAT =====

  public shared ({ caller }) func sendMessage(content : Text) : async [ChatMessage] {
    let history = switch (chatHistories.get(caller)) {
      case (?h) { h };
      case null {
        let q = Queue.empty<ChatMessage>();
        chatHistories.add(caller, q);
        q;
      };
    };

    let userMsg : ChatMessage = {
      id = nextMsgId;
      role = "user";
      content;
      timestamp = Time.now();
    };
    nextMsgId += 1;
    history.pushBack(userMsg);

    let botContent = shieldBotReply(content);
    let botMsg : ChatMessage = {
      id = nextMsgId;
      role = "bot";
      content = botContent;
      timestamp = Time.now();
    };
    nextMsgId += 1;
    history.pushBack(botMsg);

    history.toArray()
  };

  public query ({ caller }) func getChatHistory() : async [ChatMessage] {
    switch (chatHistories.get(caller)) {
      case (?h) { h.toArray() };
      case null { [] };
    };
  };

  // ===== USER STATS & REFERRALS =====

  public shared ({ caller }) func getUserStats() : async UserStats {
    ensureUserStats(caller)
  };

  public shared ({ caller }) func getReferralCode() : async Text {
    ensureUserStats(caller).referralCode
  };

  public shared ({ caller }) func registerReferral(code : Text) : async Bool {
    switch (referralCodeMap.get(code)) {
      case null { false };
      case (?referrer) {
        if (referrer == caller) { return false };
        switch (userStatsMap.get(referrer)) {
          case null { false };
          case (?rs) {
            let newScore = rs.reportsCount * 10 + (rs.referralCount + 1) * 20;
            userStatsMap.add(referrer, {
              userId = rs.userId;
              reportsCount = rs.reportsCount;
              referralCount = rs.referralCount + 1;
              safetyScore = newScore;
              referralCode = rs.referralCode;
            });
            ignore ensureUserStats(caller);
            true
          };
        };
      };
    };
  };

  public query func getLeaderboard() : async [UserStats] {
    let all = userStatsMap.toArray();
    let stats = all.map(func((_, s) : (Principal, UserStats)) : UserStats { s });
    let sorted = stats.sort(func(a : UserStats, b : UserStats) : { #less; #equal; #greater } {
      if (a.safetyScore > b.safetyScore) { #less }
      else if (a.safetyScore < b.safetyScore) { #greater }
      else { #equal }
    });
    if (sorted.size() > 20) {
      sorted.sliceToArray(0, 20)
    } else {
      sorted
    }
  };

  public query func getThreatFeed() : async [SpamReport] {
    let all = spamReports.toArray();
    let sorted = all.sort(func(a : SpamReport, b : SpamReport) : { #less; #equal; #greater } {
      if (a.timestamp > b.timestamp) { #less }
      else if (a.timestamp < b.timestamp) { #greater }
      else { #equal }
    });
    if (sorted.size() > 20) {
      sorted.sliceToArray(0, 20)
    } else {
      sorted
    }
  };

  public query func getRecentHarmfulApps() : async [HarmfulApp] {
    let all = harmfulApps.toArray();
    let sorted = all.sort(func(a : HarmfulApp, b : HarmfulApp) : { #less; #equal; #greater } {
      if (a.timestamp > b.timestamp) { #less }
      else if (a.timestamp < b.timestamp) { #greater }
      else { #equal }
    });
    if (sorted.size() > 20) {
      sorted.sliceToArray(0, 20)
    } else {
      sorted
    }
  };
};
