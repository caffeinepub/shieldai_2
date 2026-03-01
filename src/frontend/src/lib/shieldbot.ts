export function getShieldBotResponse(message: string): string {
  const lower = message.toLowerCase();

  if (/hello|hi\b|hey|greetings|sup\b/.test(lower)) {
    return "Hello! I'm ShieldBot 🛡️, your AI-powered security companion from ShieldAI. I'm here to help you navigate the digital threat landscape. You can ask me about phishing, malware, passwords, scams, VPNs, ransomware, and much more. What security topic would you like to explore today?";
  }

  if (/\bhelp\b|what can you do|topics|capabilities/.test(lower)) {
    return "I can help you with a wide range of cybersecurity topics:\n\n🎣 **Phishing** — Identifying and avoiding phishing attacks\n🦠 **Malware & Viruses** — Prevention and removal tips\n🔑 **Passwords** — Creating strong passwords and using managers\n📧 **Spam** — Dealing with unwanted and dangerous messages\n🔐 **2FA** — Two-factor authentication best practices\n🌐 **VPN** — Understanding virtual private networks\n💰 **Scams** — Recognizing and avoiding online scams\n🔒 **Ransomware** — Prevention and response strategies\n👁️ **Privacy** — Protecting your digital identity\n\nJust ask me anything about these topics!";
  }

  if (/phish|phishing/.test(lower)) {
    return "🎣 **Phishing Attacks** are one of the most common cyber threats:\n\n**What is it?** Attackers impersonate trusted entities (banks, companies, colleagues) via email, SMS, or fake websites to steal your credentials or install malware.\n\n**How to spot it:**\n• Urgent language like \"Your account will be suspended\"\n• Sender email doesn't match the official domain\n• Links that don't lead to the real site (hover before clicking!)\n• Poor spelling or grammar\n• Requests for sensitive info via email\n\n**Stay safe:**\n✅ Always verify the sender's email address\n✅ Go directly to websites by typing the URL\n✅ Use our Spam Checker to verify suspicious emails\n✅ Enable 2FA on all important accounts";
  }

  if (/malware|virus|trojan|spyware|worm/.test(lower)) {
    return "🦠 **Malware Protection Guide:**\n\n**Types of malware:** Viruses, Trojans, Spyware, Adware, Ransomware, Worms — each with different infection vectors and damage.\n\n**Prevention tips:**\n✅ Keep OS and apps updated — patches fix security holes\n✅ Use our App Scanner to check apps before installing\n✅ Download only from official app stores/verified sources\n✅ Use a reputable antivirus with real-time protection\n✅ Be cautious with email attachments (even from known senders)\n✅ Back up data regularly (3-2-1 rule)\n\n**If infected:** Disconnect from internet → Run antivirus scan → Change all passwords from a clean device → Monitor accounts for unusual activity.";
  }

  if (/password|passphrase|credential/.test(lower)) {
    return '🔑 **Strong Password Strategy:**\n\n**The golden rules:**\n• Use 16+ characters (passphrase > password)\n• Mix uppercase, lowercase, numbers, symbols\n• Never reuse passwords across sites\n• Change passwords after any breach notification\n\n**Password Managers I recommend:**\n🏆 Bitwarden (open-source, free tier)\n🏆 1Password (premium, excellent UX)\n🏆 Proton Pass (privacy-focused)\n\n**Enable 2FA everywhere possible!** Even if a password is stolen, 2FA blocks access.\n\n**Pro tip:** Use a passphrase like "Correct-Horse-Battery-Staple!9" — long, memorable, and secure.';
  }

  if (/spam|junk mail|unsolicited/.test(lower)) {
    return '📧 **Dealing with Spam Effectively:**\n\n**Spam includes:** Telemarketing calls, phishing emails, scam texts, malicious URLs.\n\n**Defense strategy:**\n✅ Use our **Spam Checker** to verify suspicious numbers/emails/URLs\n✅ Report spam to our community database — protect others!\n✅ Never click "unsubscribe" in suspicious emails (confirms your address)\n✅ Use a separate email for online signups\n✅ Enable spam filtering in your email client\n✅ Register with the Do Not Call registry for phone spam\n\n**On ShieldAI:** You can check any phone number, email, or URL in the Spam Check tab. If it\'s not in our database and you receive spam, add a report!';
  }

  if (/vpn|virtual private network|proxy/.test(lower)) {
    return "🌐 **VPN Guide — What You Need to Know:**\n\n**What VPNs do:**\n• Encrypt your internet traffic\n• Mask your IP address\n• Protect on public Wi-Fi networks\n• Bypass geographic restrictions\n\n**What to look for in a VPN:**\n✅ No-logs policy (verified by audits)\n✅ Strong encryption (WireGuard, OpenVPN)\n✅ Based in a privacy-friendly jurisdiction\n✅ Open-source (bonus points)\n\n**⚠️ Warning:** Free VPNs are often dangerous! Many sell your data. Check our App Scanner for known bad VPN apps.\n\n**Recommended:** ProtonVPN, Mullvad, Windscribe (free tier is OK for Windscribe).";
  }

  if (/scam|fraud|con|deception/.test(lower)) {
    return '💰 **Identifying & Avoiding Scams:**\n\n**Common scam types:**\n🚨 Tech support scams — Fake warnings about your "infected" computer\n🚨 Romance scams — Building trust then requesting money\n🚨 Investment scams — "Guaranteed returns" (never real)\n🚨 Lottery scams — You won something you never entered\n🚨 Impersonation scams — Fake government/police calls\n\n**Red flags:**\n• Urgency and pressure tactics\n• Requests for gift cards or crypto payments\n• Too good to be true offers\n• Unsolicited contact\n\n**Rule of thumb:** "If it feels wrong, it IS wrong." Hang up, delete, block.';
  }

  if (/ransomware|encrypt|hostage/.test(lower)) {
    return "🔒 **Ransomware — Prevention & Response:**\n\n**What it does:** Encrypts all your files and demands payment for the decryption key.\n\n**Prevention (critical):**\n✅ Maintain offline backups (3-2-1: 3 copies, 2 media, 1 offsite)\n✅ Keep all software patched and updated\n✅ Don't open unexpected email attachments\n✅ Use our App Scanner before installing software\n✅ Disable macros in Office documents by default\n✅ Use network segmentation if possible\n\n**If hit:**\n1. Disconnect immediately from all networks\n2. DON'T pay the ransom (no guarantee of recovery)\n3. Report to authorities (FBI IC3, local police)\n4. Check nomoreransom.org for free decryptors\n5. Restore from clean backup";
  }

  if (
    /2fa|two.factor|mfa|multi.factor|authentication|authenticator/.test(lower)
  ) {
    return "🔐 **Two-Factor Authentication (2FA) — Your Security Superpower:**\n\n**Why it matters:** Even if your password is stolen, 2FA blocks unauthorized access. It's the single best security upgrade you can make.\n\n**2FA methods (best to weakest):**\n🥇 Hardware keys (YubiKey) — Phishing-proof\n🥈 Authenticator apps (Authy, Google Auth) — Strong\n🥉 Email codes — Decent\n⚠️ SMS codes — Weakest (SIM swap attacks possible)\n\n**Enable 2FA on:**\n• Email accounts (highest priority!)\n• Banking/financial services\n• Social media\n• Password manager\n• Crypto wallets\n\n**Backup:** Always save your backup codes securely!";
  }

  if (/privacy|data protection|tracking|surveillance/.test(lower)) {
    return "👁️ **Digital Privacy Protection:**\n\n**Browser privacy:**\n✅ Use Firefox or Brave (Chromium with privacy defaults)\n✅ Install uBlock Origin (blocks ads AND trackers)\n✅ Use DuckDuckGo or Startpage instead of Google\n✅ Enable HTTPS-Only mode\n\n**Communication:**\n✅ Signal for messaging (end-to-end encrypted)\n✅ ProtonMail for email\n✅ Use a VPN on public networks\n\n**Social media:**\n✅ Review app permissions regularly\n✅ Limit what you share publicly\n✅ Use unique usernames across platforms\n\n**Data broker opt-outs:** DeleteMe, Privacy Bee can help remove your data from data brokers.";
  }

  if (/safe|protect|security tips|secure|stay safe/.test(lower)) {
    return "🛡️ **Essential Security Checklist:**\n\n**🔑 Accounts:**\n• Strong unique passwords + password manager\n• 2FA on all critical accounts\n• Review account activity monthly\n\n**📱 Devices:**\n• Keep OS and apps updated\n• Use full-disk encryption\n• Don't root/jailbreak without understanding risks\n\n**🌐 Online behavior:**\n• Verify URLs before entering credentials\n• Be skeptical of unsolicited contacts\n• Use our Spam Check & App Scanner\n\n**💾 Data:**\n• Regular backups (3-2-1 rule)\n• Encrypt sensitive files\n\n**🚨 Incident response:**\n• Know your contacts: Have your bank's fraud number ready\n• Document everything if you suspect a breach";
  }

  if (/dark web|darkweb|breach|leaked|pwned/.test(lower)) {
    return "🕵️ **Data Breach Monitoring:**\n\n**Check if you're exposed:**\n• Visit haveibeenpwned.com — free service to check your email against billions of leaked credentials\n• Sign up for breach alerts\n\n**If you're in a breach:**\n1. Change the password for that service immediately\n2. Change the same password everywhere else you used it\n3. Enable 2FA on the affected account\n4. Monitor your credit reports\n5. Be alert for targeted phishing using your leaked info\n\n**Pro tip:** Use unique email aliases (SimpleLogin, AnonAddy) for each service — if one leaks, you know exactly which service was breached.";
  }

  if (/social engineering|manipulation|pretexting/.test(lower)) {
    return "🧠 **Social Engineering Attacks:**\n\nThe most dangerous attacks exploit humans, not technology.\n\n**Common techniques:**\n• **Pretexting:** Creating a fabricated scenario to gain trust\n• **Baiting:** Leaving infected USB drives around hoping someone plugs them in\n• **Quid pro quo:** Offering something in exchange for information\n• **Tailgating:** Following someone into a secure area\n\n**Defense:**\n✅ Verify identity through a different channel before taking action\n✅ Don't let urgency override your judgment\n✅ It's OK to say \"I need to verify this first\"\n✅ Report suspicious contacts to security teams";
  }

  // Default response with a useful tip
  const tips = [
    '🔒 **Quick Security Tip:** Enable 2FA on your most important accounts today. It takes 5 minutes and dramatically increases your security. Ask me about "2FA" for a complete guide!',
    "🛡️ **Did you know?** 95% of cybersecurity breaches involve human error. The best security tool is awareness — you're already making the right move by using ShieldAI!",
    '🎣 **Phishing alert:** Attackers now craft personalized emails using data from social media. Always verify unexpected requests, even from "known" senders. Type: "phishing" for full guidance.',
    '🔑 **Password hygiene:** Using the same password across sites means one breach exposes everything. A password manager solves this with zero memory required. Ask me about "passwords"!',
    "📱 **App safety:** Before installing any app, check it in our App Scanner tab. Many legitimate-looking apps hide malicious payloads. Community intelligence keeps you protected.",
    "🌐 **Safe browsing:** Look for HTTPS in the URL bar before entering any information. But remember — HTTPS only means the connection is encrypted, not that the site is legitimate!",
  ];

  return tips[Math.floor(Math.random() * tips.length)];
}
