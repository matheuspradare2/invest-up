# Product Requirements Document (PRD): Invest Up

**Document Version:** 1.0.0  
**Product Stage:** UI/UX & Functional Specification  
**Target Audience:** Gen Z & Millennial Young Investors (Ages 18–30)  
**Brand Identity:** "Duolingo meets modern high-growth Fintech"  
**Design System Reference:** `Kinetic Obsidian` (Dark Mode, Obsidian Slate, Neon Spring Green `#00F59B`, Electric Purple `#8B5CF6`)

---

## 1. Executive Summary & Vision

### 1.1 Problem Statement
Young adults face significant anxiety and intimidation when approaching wealth building and financial markets:
1. **Jargon Overload:** Terms like P/VP, dividend yield, expense ratios, and asset allocation alienate beginners.
2. **Fear of Capital Loss:** Real-money trading platforms encourage impulsive behavior or instill paralysis without safe sandbox environments.
3. **Fragmented Learning:** Financial education is scattered across disconnected TikToks, Reddit threads, and dry academic textbooks with no structured roadmap or positive reinforcement loops.

### 1.2 Product Vision
**Invest Up** transforms investing into an intuitive, gamified, and low-stress journey. By pairing structured micro-learning modules (bite-sized lessons and interactive roadmaps) with a zero-risk simulated paper portfolio and community leagues, Invest Up empowers young investors to build financial literacy, cultivate lifelong habits, and demystify assets like Stocks, Brazilian FIIs / REITs, Fixed Income, ETFs, and Crypto.

---

## 2. Target Personas & User Profiles

### Primary Persona: "Alex, The Anxious Novice" (Age 22, Recent Graduate / Early Career)
* **Goal:** Wants their emergency savings to beat inflation and dream of passive income, but doesn't know where to start without losing money.
* **Pain Points:** Intimidated by traditional brokerage apps like Bloomberg terminals or complex order books; overwhelmed by stock-picking influencers.
* **Behavior:** Highly responsive to streaks, progress bars, interactive quizzes, and visual compound growth models.

### Secondary Persona: "Jordan, The Curious Dabbler" (Age 27, Young Professional)
* **Goal:** Understands basic tech stocks or crypto hype, but lacks systematic diversification, real estate fund (REIT/FII) knowledge, and risk management.
* **Behavior:** Enjoys community leaderboards, friendly competition, and sharing verified completion certificates.

---

## 3. Product Architecture & User Journey Map

```
[ Splash / App Entry ]
         │
         ▼
[ 1. Onboarding Calibration Quiz ] ──► (Goals, Risk Profile, Experience Level)
         │
         ▼
[ 2. Home Dashboard (Central Hub) ]
    ├──────────────┬──────────────┬──────────────┬──────────────┐
    ▼              ▼              ▼              ▼              ▼
[ 3. Learning Path ] [ 4. Lesson ] [ 5. Simulator ] [ 6. Community ] [ 7. Profile ]
  (Roadmap Map)     (Micro-Study)    (Paper Trades)   (Leaderboards)   (Badges & Certs)
                           │              │
                           ▼              ▼
                  [ Asset Detail Explainer (REIT / Stock / Crypto) ]
```

---

## 4. Feature Specifications by Screen Archetype

### 4.1 Onboarding Calibration Quiz
* **Objective:** Remove upfront registration friction; calibrate personalized curriculum and risk baseline in < 90 seconds.
* **Core Components:**
  * **Goal Selection:** Single-choice cards (Financial Freedom, Buying First Place, Inflation Shield, Next-Gen Tech & Crypto).
  * **Experience Baseline:** Self-declared level ("Total Rookie", "Curious Dabbler", "Occasional Trader").
  * **Risk Appetite Gauge:** 3-tier selector (Conservative Builder, Moderate Adventurer, Dynamic Growth).
  * **Trust & Compliance Disclaimer:** Clear indicator declaring a 100% simulated paper sandbox with zero real-capital risk.
* **KPI:** > 85% onboarding completion rate.

### 4.2 Home Dashboard
* **Objective:** Daily active engagement center driving consistent learning habits.
* **Core Components:**
  * **Identity & Status Bar:** User handle, Level badge (e.g., Level 4 *Savvy Saver*), and XP progress bar toward Level 5.
  * **Daily Mastery Dial:** Circular percentage tracker with Daily Streak counter (`🔥 5 Days`) and XP streak bonus claims.
  * **Next Recommended Lesson Card:** High-contrast contextual banner with estimated completion time (e.g., *FIIs & Real Estate Funds: Becoming a Landlord for $10*).
  * **Snapshot Metrics Grid:** 4-quadrant dynamic overview of Simulator Balance ($12,450.00), Modules Mastered (3/6), Badges Earned (7), and Silver League Rank (#4).
  * **Daily Quest Card:** Actionable daily mission (e.g., "Complete 1 simulator trade today — +20 XP").

### 4.3 Learning Path Roadmap Map
* **Objective:** Visual, sequential progression modeled on proven Duolingo-style node trees.
* **Core Components:**
  * **Stage Filtering:** Category pills (All Stages, Beginner, Intermediate, Advanced).
  * **Path Nodes:** Interconnected step nodes showing:
    * *Completed:* Checkmarked nodes with 3-star performance ratings.
    * *Active / Next Up:* Pulsing neon green action node displaying instant XP reward (+60 XP).
    * *Locked / Boss Level:* Milestone locks gating advanced modules (e.g., Crypto & Web3, Portfolio Mastery Boss Level).
  * **Milestone Treasure Chests:** Claimable bonus XP rewards upon stage completion.

### 4.4 Bite-Sized Lesson & Micro-Quiz
* **Objective:** Transform heavy financial theory into easily digestible 2-minute visual modules.
* **Core Components:**
  * **Progress Header:** Module and lesson step counter with close/back navigation.
  * **Visual Metaphor Canvas:** Custom graphical anchor (e.g., Money tree with passive yield sprouts for dividend concepts).
  * **"Total Return Formula" Breakdown:** Simplified arithmetic equations showing Capital Appreciation + Cash Dividends = Total Owner Value.
  * **Real-World Analogy Callout:** Jargon-free comparisons to familiar household brands.
  * **End-of-Lesson Quick Check Quiz:** Multiple-choice verification widget with instantaneous validation feedback and XP attribution.

### 4.5 Investment Simulator (Zero-Risk Paper Sandbox)
* **Objective:** Hands-on experiential learning without fear of losing real money.
* **Core Components:**
  * **Virtual Net Worth Card:** Total simulated portfolio balance, net percentage return, and unallocated cash to deploy.
  * **"Compound Magic" Time Machine:** Interactive compound interest calculator with adjustable monthly deposit sliders ($50 to $1,500/mo) and multi-year time horizon slider (1 to 30 years) visualizing capital vs. interest growth.
  * **Diversification Allocation Bar:** Color-coded multi-asset asset distribution (ETFs, Real Estate FIIs, Fixed Income, Crypto).
  * **Open Positions List:** Active mock holdings with real-time delayed quote pricing and percentage gains.

### 4.6 Asset Detail Explainer (REIT / FII Focus)
* **Objective:** Demystify institutional investment instruments into plain English.
* **Core Components:**
  * **Asset Header & Tagging:** Asset symbol (e.g., KNRI11), exchange listing, and risk tier badge.
  * **Physical Underlying Asset Banner:** Visual reminder of what the fund physically owns (e.g., 18 corporate towers and logistics depots).
  * **"What Does This Actually Mean?" Card:** Plain-English summary explaining passive rent collection and tax-free dividends.
  * **Key Indicators Grid:** Educational metrics with informative explainer tooltips:
    * Dividend Yield (P/Y)
    * P/VP (Price to Book Value Discount)
    * Physical Vacancy Rate
  * **Interactive Rent Payout Simulator:** Share count slider projecting estimated monthly dividend deposits.
  * **Direct Action CTA:** "Practice Buy in Simulator" bridging education directly to sandbox application.

### 4.7 Community & Gamified Leaderboard
* **Objective:** Social proof, healthy peer competition, and habit retention.
* **Core Components:**
  * **League Tier Banner:** Weekly tier countdown (e.g., Silver League, 2d 14h left) with Promotion Zone cutoffs (Top 5 advance to Gold).
  * **Live Standings Roster:** Ranked leaderboard with peer avatars, titles, and real-time XP scores.
  * **Weekly Team Quests:** Multi-step collective challenges (e.g., *The REIT Deep Dive*, *Diversification Hero*) with claimable rewards.
  * **Peer Activity Stream:** Real-time social feed celebrating friend milestones and unlocked badges.

### 4.8 Profile, Trophy Cabinet & Credentials
* **Objective:** Long-term achievement tracking, pride of mastery, and account settings.
* **Core Components:**
  * **User Profile Header:** Avatar, handle, join date, and title badge.
  * **Core Stats Grid:** Current streak (days), total XP earned, badges unlocked, and lessons completed.
  * **Trophy Cabinet:** 6-grid badge display showing unlocked achievements (*Mini Landlord*, *Inflation Buster*, *Paper Bull*) and preview of locked trophies.
  * **Verified Certificates of Completion:** Digital credential card with credential ID, 1-tap LinkedIn/Social share, and PDF export.
  * **Settings & Preferences:** Daily goal adjustment, risk profile re-calibration, audio chimes toggle, and streak reminder controls.

---

## 5. Design System & Technical Constraints

### 5.1 Design Tokens (Kinetic Obsidian)
* **Background Surfaces:**
  * Base Obsidian: `#0A0E16`
  * Surface Container Low: `#181C24`
  * Surface High / Bright: `#202531` / `#353942`
* **Accent & Brand Colors:**
  * Growth / Positive Green: `#00F59B` (Neon Emerald)
  * XP / Gamification Purple: `#8B5CF6` (Electric Violet)
  * Caution / Warning: `#F59E0B`
  * Surface Borders: `rgba(255, 255, 255, 0.08)`
* **Typography:**
  * Family: *Plus Jakarta Sans* (Weights: 400 Regular, 500 Medium, 600 SemiBold, 700 Bold, 800 ExtraBold).
* **Radii & Touch Targets:**
  * Cards: `rounded-2xl` to `rounded-3xl` (16px–24px)
  * Buttons & Badges: `rounded-full`
  * Minimum touch target: `48px x 48px`

### 5.2 Legal & Regulatory Compliance
* **Prominent Non-Financial Advice Disclaimer:** Every key analytical and simulator screen must feature the mandatory footer note:
  > *"Educational simulation only. Not financial advice. Past performance does not guarantee future results."*
* **Zero Real Capital Guarantee:** All transactions occur exclusively with mock digital currency; no real bank account linking required for initial tier learning.

---

## 6. Success Metrics & Roadmap

| Milestone | Deliverable | Target Metric |
|---|---|---|
| **Phase 1: Alpha** | 8 Core Mobile Screens + Sandbox Simulator Engine | > 65% D7 User Retention |
| **Phase 2: Beta** | Interactive Quiz Engine, Social Friend Duels & Quests | > 4.5 Lessons / Active User / Week |
| **Phase 3: V1 Launch** | Brokerage Sandbox API integration & Certifications | > 40% Completion Rate for Module 1 |
