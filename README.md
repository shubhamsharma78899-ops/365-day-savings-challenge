<div align="center">
  <img src="docs/branding/logo.svg" alt="TUKI 365 Logo" width="88" height="88" />
  <h1>365-Day Savings Challenge (TUKI 365)</h1>
  <p>
    <strong>Small steps. Big savings.</strong><br />
    A calm, flexible 365-day savings tracker for 2027—save at your own pace, in any order.
  </p>
  <p>
    <a href="https://365-day-savings-challenge.vercel.app"><strong>Live Demo</strong></a>
    ·
    <a href="https://github.com/shubhamsharma78899-ops/365-day-savings-challenge"><strong>GitHub Repository</strong></a>
    ·
    <a href="#installation-and-local-development"><strong>Local Setup</strong></a>
  </p>
  <img src="docs/branding/social-preview.jpg" alt="TUKI 365 Social Preview" width="760" />
</div>

---

## Project Overview

Traditional 365-day savings challenges require saving increasingly larger amounts as the year goes on, which often becomes stressful toward December.

**365-Day Savings Challenge (TUKI 365)** flips that model by making every day's block flexible:

- Each of the 365 days in **2027** (`Jan 1, 2027` – `Dec 31, 2027`) has a predetermined target from **₹1 to ₹365**.
- You can complete **any block in any order**, depending on your cash flow that day.
- Have a great week? Knock out a ₹300+ block early. Having a tighter week? Complete a ₹10 or ₹25 block to keep your momentum alive.
- You can complete multiple blocks on the same calendar date while keeping the annual ₹66,795 goal intact.

## Live Demo

- **Production App**: [https://365-day-savings-challenge.vercel.app](https://365-day-savings-challenge.vercel.app)

## Key Features

- **365-Day 2027 Challenge Board**: All 365 days (`2027-01-01` to `2027-12-31`) organized by month with month-jump navigation and `All` / `Pending` / `Completed` filters.
- **Flexible Out-of-Order Completion**: Tap any pending block to record a deposit regardless of the calendar date.
- **Custom Actual Amount Recording**: Defaults to the block's target amount while allowing you to record more or less, edit past entries, or undo a completion with confirmation.
- **8 Distinct Completion Emblems**: Completed blocks transform into varied achievement emblems (`star`, `coin`, `leaf`, `check`, `diamond`, `trophy`, `sparkle`, `shield`) across soft sage-green variations.
- **TUKI Tortoise Mascot**: A custom SVG tortoise companion (with a customizable name) that celebrates completions and milestone tiers at **25%**, **50%**, **75%**, and **100%**.
- **55 Non-Repeating Motivational Quotes**: Every newly completed block triggers a celebratory popup with a fresh quote.
- **Simple Onboarding & Profile Settings**: Choose a display name and one of **10 custom circular cartoon SVG avatars**—no email, phone number, or sensitive personal data required.
- **Statistics & Activity History**:
  - Hero progress bar and percentage tracking (blocks completed & target amount saved).
  - Four overview cards: **Total Saved**, **Remaining Savings**, **Days Completed**, and **Calendar Streak** (distinguishing real-world active calendar days from 2027 challenge blocks).
  - Monthly breakdown bars, **Best Saving Day**, **Average per Block**, and recent calendar activity log.
- **Local Persistence & CSV Export**: Saves automatically to browser `localStorage`, supports full challenge reset with confirmation, and exports your 365-day log as a `.csv` file.

## Savings Mathematics

The default 2027 challenge assigns an incremental target to each day:

- Day 1 = **₹1**
- Day 2 = **₹2**
- Day 3 = **₹3**
- ...
- Day 365 = **₹365**

The total annual target is calculated dynamically from the generated 365-day schedule:

$$\text{Total} = \frac{365 \times 366}{2} = ₹66,795$$

Because each block retains its target value regardless of when it is completed, completing blocks in any order always adds up to the same **₹66,795** target.

## Screenshots

### Mobile Dashboard & 365-Day Grid

<img src="docs/screenshots/mobile-dashboard.png" alt="TUKI 365 Mobile Dashboard and 365-Day Grid" width="320" />

## Tech Stack

- **React 19** — UI components and state management
- **TypeScript 5.7** — Strict static typing
- **Vite 6** — Fast development server and production bundler
- **Tailwind CSS 4** — Utility-first styling (`@tailwindcss/vite`)
- **Lucide React** — Crisp UI and completion emblem icons
- **Browser `localStorage`** — Client-side persistence
- **Vercel** — Production hosting and Git-connected deployments

## Installation and Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/shubhamsharma78899-ops/365-day-savings-challenge.git
   ```
2. **Navigate into the project directory**
   ```bash
   cd 365-day-savings-challenge
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Start the development server**
   ```bash
   npm run dev
   ```
5. **Run TypeScript checks and build for production**
   ```bash
   npm run typecheck
   npm run build
   ```
6. **Preview the production build locally** (optional)
   ```bash
   npm run preview
   ```

## Project Structure

```text
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── workflows/
│   │   └── ci.yml                 # Typecheck & Vite build CI
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── branding/
│   │   ├── logo.svg               # Project logo
│   │   └── social-preview.jpg     # GitHub social preview banner
│   └── screenshots/
│       └── mobile-dashboard.png   # Verified mobile UI screenshot
├── src/
│   ├── assets/
│   │   ├── avatars.tsx            # 10 custom SVG cartoon avatars
│   │   └── TukiMascot.tsx         # TUKI tortoise SVG mascot & milestone copy
│   ├── components/
│   │   ├── Header.tsx             # Top bar with logo, user avatar, & settings
│   │   ├── HeroSection.tsx        # Headline, progress bar, & TUKI status card
│   │   ├── InsightsSection.tsx    # Monthly breakdown, highlights, & CSV export
│   │   ├── ModalDialog.tsx        # Accessible native <dialog> wrapper
│   │   ├── OnboardingPage.tsx     # Name & avatar onboarding flow
│   │   ├── OverviewCards.tsx      # 4 core statistic cards
│   │   ├── ProfileSettingsModal.tsx
│   │   ├── QuotePopup.tsx         # Post-completion motivational quote popup
│   │   ├── SavingsGrid.tsx        # 365-day grid with filters & month nav
│   │   └── TransactionModal.tsx   # Record, edit, or undo a day's saving
│   ├── data/
│   │   └── quotes.ts              # 55 motivational quotes + non-repeat picker
│   ├── types/
│   │   └── savings.ts             # TypeScript interfaces
│   ├── utils/
│   │   ├── savings.ts             # 365-day generator, stats, & CSV export
│   │   └── storage.ts             # localStorage persistence helpers
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Data and Privacy

- **Local Storage Only**: Your profile name, avatar choice, mascot name, and completed savings blocks are stored locally in your browser via `localStorage`.
- **No Cross-Device Sync**: Data is specific to the browser and device you use and does not automatically synchronize across devices.
- **Browser Storage Notice**: Clearing your browser site data or `localStorage` will erase saved records (use **Export CSV** regularly to back up your history).
- **No Financial Transactions**: This app is a personal savings tracker only—it does not connect to banks, UPI, or payment gateways, and does not move real money.

## Deployment

This project is configured for **Vercel** via [`vercel.json`](vercel.json):

- **Framework Preset**: `vite`
- **Install Command**: `npm install`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

The GitHub repository is connected to Vercel, so pushing new commits to `main` automatically triggers a fresh production build and deployment.

## Future Improvements

The following ideas are planned for future iterations (not yet implemented):

- Optional cloud synchronization and user authentication
- Customizable challenge durations, start dates, and target formulas
- Multi-currency support beyond INR (`₹`)
- Enhanced year-over-year savings analytics and charts

## License

No open-source license file has been added to this repository yet. Please contact the repository owner or watch for an upcoming `LICENSE` update before redistributing.

## Contributing & Acknowledgements

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) before opening a pull request.

Built with [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vite.dev/), [Tailwind CSS](https://tailwindcss.com/), and [Lucide Icons](https://lucide.dev/).
