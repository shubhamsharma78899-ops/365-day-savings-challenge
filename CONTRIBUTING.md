# Contributing to 365-Day Savings Challenge

Thank you for your interest in contributing! This project aims to keep saving money calm, flexible, and approachable.

## Getting Started

1. **Fork** the repository and clone your fork locally:
   ```bash
   git clone https://github.com/shubhamsharma78899-ops/365-day-savings-challenge.git
   cd 365-day-savings-challenge
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the local dev server**:
   ```bash
   npm run dev
   ```

## Before Opening a Pull Request

Run both checks to ensure your changes pass CI:

```bash
npm run typecheck
npm run build
```

## Guidelines

- **Keep it minimal**: Preserve the calm, clutter-free visual identity (`#F8F7F2` warm off-white, `#244C3A` forest green, `#A9BEA8` sage, `#E9BD68` muted gold).
- **Avoid unnecessary dependencies**: Prefer clean TypeScript utilities and native browser APIs where practical.
- **Verify calculations**: Any changes to `src/utils/savings.ts` must preserve exact dynamic totals (`₹66,795` for the default 365-day challenge) and `localStorage` backward compatibility.
- **Use the PR template**: Fill out `.github/PULL_REQUEST_TEMPLATE.md` when submitting your pull request.
