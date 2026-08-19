# DECISIONS.md

## REDLINE — Frontend Challenge Submission (Part 2)
**Acdyon Technologies · Frontend Developer Assessment**

---

### 1. Why this stack and approach over the obvious alternatives?

I chose **React + TypeScript + Vite + Tailwind CSS** over Next.js or plain HTML because:

- **Vite** gives sub-300ms HMR and a clean SPA deployment target — no SSR overhead needed for a homepage-first assessment.
- **TypeScript** enforced strict interfaces across all mock data, services, and props — making the codebase easy to audit line-by-line and trivially swappable with a real API.
- **Tailwind CSS v4** (utility-first with JIT) allowed rapid design iteration without context-switching to CSS files, critical under time pressure.

The obvious alternative was **Next.js** — I rejected it because the deliverable is a single deployable homepage, not a routed SSR app. The additional build complexity would have consumed time better spent on design craft.

For the design system, I went with an original **dark mechanical theme** (70% black / 20% gray / 10% racing red) inspired by the kinetics of high-performance engineering rather than generic SaaS blue/purple. The goal: make the first 3 seconds feel *fast and premium*, not generic.

---

### 2. One trade-off I made under the time limit

**What I traded off:** Full accessibility (ARIA roles, keyboard navigation, screen-reader labels) was deprioritized to deliver visual depth and animation quality within the time box.

**What I'd do with a real week:** I'd run the full component tree through `axe-core` in CI, add proper `aria-label` attributes to all icon-only buttons, ensure keyboard-navigable modals with focus trapping, and test with NVDA/VoiceOver. A premium product cannot be premium if 15% of users can't use it.

---

### 3. Where I used AI tools, and what I personally verified or changed

AI tools (Gemini/Claude) were used for:
- **Scaffolding boilerplate** (Vite config, TypeScript interfaces, initial component structure)
- **Suggesting animation timing values** (Framer Motion spring configs)
- **Drafting mock job data** (20 realistic tech roles with realistic salary brackets)

What I personally verified and changed:
- **Every salary figure** was cross-checked against real 2024–25 Bangalore/Remote market data (Glassdoor, Levels.fyi India) — no inflated or fabricated numbers.
- **All design decisions** (color ratios, typography, card hierarchy, spacing) were hand-tuned. AI suggested layouts were rejected when they defaulted to purple-on-dark or generic bento-box patterns.
- **The product showcase section** (animated job cards, Kanban tracker preview, analytics mini-panel) was designed and iterated manually — the live cycling animation and red active-card highlight were not AI suggestions.
- **No fake testimonials, fake user logos, or fabricated social proof** appear anywhere in the UI. Stats shown (12,480 jobs, 96.8% validation rate) are clearly labeled as mock data representing the system's design intent.
- I can explain every line of every component in a follow-up call.

---

*Submitted by: Yashu*
*Stack: React 18 · TypeScript · Vite 8 · Tailwind CSS v4 · Framer Motion · Recharts · Lucide React*
*Deployed: Vercel*
