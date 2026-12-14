<div align="center">

<img src="./assets/brand/icon-rounded-512.png" alt="LedzR App Icon" width="110" height="110" />

# LedzR — Private Offline Ledger & Quick Shake Cashbook

**A fast, private, offline-first personal and business cashbook for Android — featuring 24/7 Quick Shake-to-Add, on-device Receipt OCR, multi-workspace accounting, analytics, PDF/Excel reports, biometric lock, and optional encrypted Google Drive backup.**

[![Live Website](https://img.shields.io/badge/Website-ledzr.vercel.app-0b1324?style=for-the-badge&logo=vercel&logoColor=white)](https://ledzr.vercel.app/)
[![Release](https://img.shields.io/badge/Android%20APK-v1.0.3%20(57.5%20MB)-c9942d?style=for-the-badge&logo=android&logoColor=white)](https://github.com/isar-durganand/LedzR-Website/releases/download/v1.0.3/LedzR-v1.0.3.apk)
[![Offline First](https://img.shields.io/badge/Privacy-100%25%20Offline--First-0e9f6e?style=for-the-badge)](#privacy--security-architecture)
[![Zero Ads](https://img.shields.io/badge/Pricing-Free%20%C2%B7%20Zero%20Ads-2563eb?style=for-the-badge)](#why-ledzr)

[Live Website](https://ledzr.vercel.app/) · [Download Signed APK](https://ledzr.vercel.app/download) · [All Features](https://ledzr.vercel.app/features) · [Expense Tracker Guide](https://ledzr.vercel.app/expense-tracker-app) · [Budget Manager Guide](https://ledzr.vercel.app/budget-manager-app) · [Income & Expense Tracker](https://ledzr.vercel.app/income-expense-tracker) · [Privacy Policy](https://ledzr.vercel.app/privacy) · [Contact & FAQ](https://ledzr.vercel.app/contact)

</div>

---

## Overview

**LedzR** (`com.ledzr.app`) is built for individuals, families, and small businesses who want fast, reliable cashbook accounting on Android **without** mandatory logins, cloud tracking, banner ads, or subscription paywalls. Every transaction, receipt photo, budget, and account balance lives locally on your phone in an app-private SQLite database—with optional daily backups directly to your own Google Drive or AES-256 encrypted `.lzbk` archives.

### Signature Feature: Quick Shake-to-Add (24/7 Screen-Gated Overlay)

Paid for lunch, fuel, tea, or groceries? Give your phone a brisk **double-shake** from your home screen or any open app—LedzR slides up a translucent **Quick Cash Out** keypad right over your screen so you can log expenses in ~3 seconds.

- **Works Over Any Screen:** Posts directly into your active Workspace & Account without launching the full app.
- **Smart Quick Chips:** Built-in quick tags (`Lunch`, `Fuel`, `Tea / Snacks`, `Shopping`) plus an oversized tactile keypad and optional note field.
- **Zero Standby Battery Drain:** Accelerometer detection runs strictly while your screen is awake and pauses immediately when the screen turns off.

---

## Screenshots (Captured Live on Android v1.0.3)

### Daily Ledger, Quick Shake & Workspaces

| Quick Shake-to-Add Overlay | Daily Cashbook Ledger | Rich Entry Editor & OCR | Workspace Profiles |
| :---: | :---: | :---: | :---: |
| <img src="./assets/screenshots/quick-shake-overlay.jpg" alt="LedzR Quick Shake Cash Out floating overlay" width="210" /> | <img src="./assets/screenshots/daily-ledger.jpg" alt="LedzR Daily Ledger with carry forward balance" width="210" /> | <img src="./assets/screenshots/entry-editor.jpg" alt="LedzR Entry Editor with Receipt OCR and calculator" width="210" /> | <img src="./assets/screenshots/workspace-profiles.jpg" alt="LedzR Workspace Profiles and Consolidated Net Worth" width="210" /> |
| Double-shake anywhere while awake to log Cash Out over any app. | Carry-forward totals, date-locked entry, and running balance per row. | Inline calculator, offline Receipt OCR, line items, IOU, and PDF/photo attachments. | Separate Personal, Family, and Business books with Consolidated Net Worth. |

### Analytics, Calendar & Built-In Financial Tools

| Multi-Account Picker | Analytics & Budgets | Monthly Cashflow Calendar | Tools & Utilities Hub |
| :---: | :---: | :---: | :---: |
| <img src="./assets/screenshots/account-picker.jpg" alt="LedzR Multi-Account Picker" width="210" /> | <img src="./assets/screenshots/analytics-budgets.jpg" alt="LedzR Analytics and Budgets dashboard" width="210" /> | <img src="./assets/screenshots/calendar-view.jpg" alt="LedzR Monthly Cashflow Calendar" width="210" /> | <img src="./assets/screenshots/tools-hub.jpg" alt="LedzR Tools and Utilities Hub" width="210" /> |
| Switch between All Accounts, Cash, and Bank with opening balances. | Savings Rate ring, Daily Burn, 6-Month Cashflow chart, and Category donut. | Per-day inflow/outflow grid—tap any day to inspect or add entries. | Export PDF/Excel/CSV, Cash Counter, Notebook, IOUs, Recurring Bills & Recycle Bin. |

### Power Shortcuts, Cloud Vault & App Security

| Quick Power Menu | Backup & Restore Vault | Appearance & Controls | Biometric & Decoy Lock |
| :---: | :---: | :---: | :---: |
| <img src="./assets/screenshots/quick-menu.jpg" alt="LedzR Quick Power Menu" width="210" /> | <img src="./assets/screenshots/backup-restore.jpg" alt="LedzR Google Drive and AES-256 .lzbk Backup" width="210" /> | <img src="./assets/screenshots/settings-screen.jpg" alt="LedzR Settings and Accessibility screen" width="210" /> | <img src="./assets/screenshots/biometric-lock.jpg" alt="LedzR Biometric and PIN Lock screen" width="210" /> |
| One-tap access to statements, OCR scanner, transfers, calculator, and sort. | Daily Google Drive sync, AES-256 `.lzbk` archives, and 5 rolling auto-snapshots. | System/Light/Dark themes, High-Contrast Mode, Reduce Motion, and Shake settings. | Fingerprint/Face unlock, 4–6 digit App PIN, and Stealth Decoy PIN vault. |

---

## Why LedzR?

| Capability | LedzR (`v1.0.3`) | Typical Cloud Expense Apps |
| :--- | :--- | :--- |
| **Storage & Sign-Up** | **100% Offline SQLite · No Account Needed** | Mandatory registration & remote servers |
| **Instant Capture** | **Quick Shake-to-Add 24/7 overlay** over any screen | Must unlock, find app, and load menus |
| **Ads & Pricing** | **Zero Ads · Completely Free · No Paywalls** | Banner ads or monthly subscriptions |
| **Cloud & Local Backup** | **Google Drive (`drive.file` only) + AES-256 `.lzbk`** | Proprietary vendor-locked sync |
| **OCR & Reports** | **On-device Receipt OCR + PDF, Excel (`.xlsx`), CSV** | Cloud OCR upload or paid export tier |
| **Security** | **Biometrics, App PIN, Stealth Decoy PIN** | Basic passcode or none |

---

## Complete Feature List

- **Contextual Daily Ledger & Carry Forward:** Launches straight onto today's cashbook with previous balance carried forward. Navigating to any past/future date and tapping *Cash In* or *Cash Out* pre-selects that exact date automatically. Swipe left on rows to duplicate or delete (with Recycle Bin recovery).
- **Multi-Workspace Profiles & Atomic Transfers:** Maintain separate Personal, Family, Business, or Trip workspaces with independent currencies, color accents, opening balances, and a Consolidated Net Worth summary. Transfer funds atomically between Cash, Bank, and Wallet accounts.
- **Rich Transaction Editor & On-Device OCR:** Built-in inline amount calculator, custom categories, itemized bill lines, IOU/Lend flag, Camera/Gallery/PDF attachments, and offline Camera Receipt OCR.
- **Analytics, Budgets & Cashflow Calendar:** Savings Rate ring, Daily Burn rate, monthly spend projection, 6-Month Cashflow bar + net trend chart, Category donut, monthly Budgets, and interactive daily calendar.
- **10 Built-In Money Utilities:** Branded custom-date PDF / Excel (`.xlsx`) / CSV statements, Cash Denomination Counter, Quick Notebook (with 1-tap cash log conversion), IOU Tracker, Recurring Bills & reminders, Accounts manager, and Recycle Bin.
- **Personalization & Accessibility:** System/Light/Dark appearance, High-Contrast Mode, Reduce Motion, Keep Screen On while reconciling cash, and customizable date/number formats.

---

## Download & Verify Signed Android APK (`v1.0.3`)

| Property | Value |
| :--- | :--- |
| **Application Name** | LedzR |
| **Package ID** | `com.ledzr.app` |
| **Version** | `1.0.3` (Build `4`) |
| **Minimum Android** | Android 7.0+ (API 24) |
| **Signed APK Size** | `57.5 MB` (`60,310,230` bytes) |
| **Direct Website Download** | [`https://ledzr.vercel.app/ledzr-v1.0.3.apk`](https://ledzr.vercel.app/ledzr-v1.0.3.apk) |
| **GitHub Release Mirror** | [`LedzR-v1.0.3.apk`](https://github.com/isar-durganand/LedzR-Website/releases/download/v1.0.3/LedzR-v1.0.3.apk) |
| **APK SHA-256 Checksum** | `0e2d4e18aac6c27a4778285ac70edd6bb253848cf35f7a207283cd2ce97d317d` |

### Verify File Integrity (Optional)

```powershell
# Windows (PowerShell)
(Get-FileHash .\LedzR-v1.0.3.apk -Algorithm SHA256).Hash.ToLower()
```

```bash
# macOS / Linux
sha256sum LedzR-v1.0.3.apk
# Expected: 0e2d4e18aac6c27a4778285ac70edd6bb253848cf35f7a207283cd2ce97d317d
```

### Android Installation Steps

1. Download **`LedzR-v1.0.3.apk`** from the [Download Page](https://ledzr.vercel.app/download) or [GitHub Releases](https://github.com/isar-durganand/LedzR-Website/releases/tag/v1.0.3).
2. Open `LedzR-v1.0.3.apk` from your browser's Downloads bar or the Android Files app.
3. If prompted, tap **Settings** → toggle **Allow from this source**, then return and tap **Install**.
4. *(Optional)* Open **Tools → Shake-to-Add** inside LedzR and grant **Display over other apps** to activate 24/7 Quick Shake entry over any screen.
5. *(Optional Automatic Updates Without Google Play)* Add `https://github.com/isar-durganand/LedzR-Website` inside [Obtainium](https://obtainium.im/) to receive automatic update alerts for new signed GitHub APK releases.

---

## Topic Guides & Use-Case Hubs

| Guide | What It Covers | Link |
| :--- | :--- | :--- |
| **Expense Tracker App for Android** | 3-second Quick Shake entry, offline Receipt OCR, Daily Burn & zero-ads tracking | [ledzr.vercel.app/expense-tracker-app](https://ledzr.vercel.app/expense-tracker-app) |
| **Budget Manager App for Android** | Monthly category budgets, Savings Rate ring, 6-month cashflow & workspaces | [ledzr.vercel.app/budget-manager-app](https://ledzr.vercel.app/budget-manager-app) |
| **Daily Income & Expense Tracker** | Carry-forward Cash In / Cash Out ledger, atomic transfers, IOUs & PDF/Excel export | [ledzr.vercel.app/income-expense-tracker](https://ledzr.vercel.app/income-expense-tracker) |
| **Offline Cashbook App** | Daily ledger workflows, Cash Denomination Counter, Notebook & Recycle Bin | [ledzr.vercel.app/offline-cashbook](https://ledzr.vercel.app/offline-cashbook) |
| **Quick Shake-to-Add Overlay** | Screen-gated accelerometer engine with smart chips & zero standby drain | [ledzr.vercel.app/quick-shake-expense-tracker](https://ledzr.vercel.app/quick-shake-expense-tracker) |
| **Encrypted Backup & Security** | AES-256-GCM `.lzbk` archives, `drive.file` Drive isolation & Stealth Decoy PIN | [ledzr.vercel.app/encrypted-backup-security](https://ledzr.vercel.app/encrypted-backup-security) |

---

## Privacy & Security Architecture

- **Zero Central Servers:** LedzR has no developer database, no account requirement, and no third-party ad or analytics SDKs.
- **Google Drive Least-Privilege Backup:** Optional Google Sign-In requests only `https://www.googleapis.com/auth/drive.file`, `userinfo.email`, and `userinfo.profile`. LedzR can access **only** backup files it creates inside your private `LedzR Backups` folder—never any other files in your Drive. Fully adheres to the [Google API Services User Data Policy (Limited Use)](https://developers.google.com/terms/api-services-user-data-policy).
- **AES-256-GCM Vault:** Local `.lzbk` exports and Google Drive backups use authenticated AES-256-GCM encryption, alongside 5 rolling on-device auto-snapshots and legacy `cashbook.db` import.

Read the complete [Privacy Policy](https://ledzr.vercel.app/privacy) and [Terms of Service](https://ledzr.vercel.app/terms).

---

## Website Repository Structure & SEO / AI Discovery

This repository powers the official **LedzR** marketing, documentation, and direct-download website deployed at **[ledzr.vercel.app](https://ledzr.vercel.app/)**:

```text
.
├── index.html                          # Landing page (Hero, Quick Shake, Coverflow Carousel, Bento Guides, Comparison, FAQ)
├── features.html                       # Filterable feature deep-dive & visual walkthroughs
├── download.html                       # Signed APK download, SHA-256 verification, Obtainium & Android install guide
├── expense-tracker-app.html            # High-intent guide: Private Offline Expense Tracker App
├── budget-manager-app.html             # High-intent guide: Calm Offline Budget Manager App
├── income-expense-tracker.html         # High-intent guide: Daily Income & Expense Tracker
├── offline-cashbook.html               # Guide: Offline Cashbook & Multi-Workspace Accounting
├── quick-shake-expense-tracker.html    # Guide: 24/7 Screen-Gated Quick Shake Expense Overlay
├── encrypted-backup-security.html      # Guide: AES-256 .lzbk Vault & Google Drive Security
├── privacy.html                        # Privacy Policy & Google Drive Limited Use disclosure
├── terms.html                          # Terms of Service
├── contact.html                        # Support email composer & FAQ accordion
├── 404.html                            # Custom 404 page (noindex)
├── manifest.webmanifest                # Web App Manifest
├── vercel.json                         # Clean URLs, signed APK release redirect & crawler/cache headers
├── robots.txt                          # Search engine & AI crawler permissions
├── sitemap.xml                         # XML Sitemap + Image Sitemap (12 canonical URLs)
├── feed.xml                            # RSS 2.0 feed + WebSub hub declaration
├── llms.txt                            # Concise AI/LLM discovery entry point
├── llms-full.txt                       # Complete AI knowledge base for LedzR v1.0.3
├── ledzr-indexnow-9f4e2a7c8b1d.txt     # IndexNow instant indexing verification key
└── assets/
    ├── brand/                          # Official logos, favicons, og-cover.png & 120×120 Google OAuth branding logo
    ├── css/styles.css                  # Responsive Swiss-glass design system (Light/Dark) + Coverflow CSS
    ├── js/main.js                      # Theme persistence, Coverflow engine, Lightbox, Filters & Mailto
    └── screenshots/                    # All 12 real Android screenshots (780×1693)
```

### Technical SEO, Distribution & AI Discovery
- **Full-Viewport 3-Up Curved Coverflow Carousel:** Interactive, touch/swipe/keyboard-accessible showcase with vertical caption transitions, category filters, and full-size Lightbox zoom.
- **Technical SEO & GEO (AI Search):** Clean extensionless routing (`/features`, `/download`, `/expense-tracker-app`, `/budget-manager-app`, `/income-expense-tracker`, `/offline-cashbook`, `/quick-shake-expense-tracker`, `/encrypted-backup-security`, `/privacy`, `/terms`, `/contact`), `@id`-linked Schema.org JSON-LD, `llms.txt` / `llms-full.txt`, RSS `feed.xml` with WebSub, and IndexNow integration.
- **Responsive Across All Devices:** Tested across `320px`, `375px`, `768px`, `1045px`, and `1366px` viewports with a fixed top header, mobile drawer, and zero horizontal overflow.

### Preview Locally

```bash
# Serve with Vercel-style clean URLs on http://127.0.0.1:8080/
python -c "import http.server;
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        import os; res = super().translate_path(p)
        return res + '.html' if not os.path.exists(res) and os.path.exists(res + '.html') else res
http.server.ThreadingHTTPServer(('127.0.0.1', 8080), H).serve_forever()"
```

---

## Support & Contact

- **Developer Email:** [isardurganand@gmail.com](mailto:isardurganand@gmail.com)
- **Web Contact & FAQ:** [ledzr.vercel.app/contact](https://ledzr.vercel.app/contact)
- **RSS Updates Feed:** [ledzr.vercel.app/feed.xml](https://ledzr.vercel.app/feed.xml)
- **AI / LLM Context:** [ledzr.vercel.app/llms.txt](https://ledzr.vercel.app/llms.txt) · [ledzr.vercel.app/llms-full.txt](https://ledzr.vercel.app/llms-full.txt)

---

<div align="center">
  <sub>© 2026 LedzR · Private Offline Ledger for Android (<code>com.ledzr.app</code>)</sub>
</div>
