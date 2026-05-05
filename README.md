# ⚙ CodeLens AI — Instant Code Reviews

> An AI-powered code review assistant built with **React 18**, **TypeScript**, and the **Claude API**. Paste any code snippet and get expert-level feedback on bugs, performance, security, and best practices — instantly.

![CodeLens AI](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Claude API](https://img.shields.io/badge/Claude-API-D97706)

---

## ✨ Features

- 🔍 **AI Code Analysis** — Leverages Claude (claude-sonnet) to review code like a senior engineer
- 📊 **Score & Verdict** — Visual quality score (0–100) with animated ring chart
- 🔴 **Severity Classification** — Issues grouped into Critical / Warning / Suggestion
- ✅ **Positive Feedback** — Highlights what's done well, not just problems
- 💡 **Actionable Fixes** — Every issue comes with a concrete suggestion
- 🌐 **Multi-language** — TypeScript, JavaScript, Python, Java, CSS, HTML
- 🧪 **Sample Snippets** — 3 built-in code samples with intentional bugs to try
- 🔐 **Privacy-first** — API key never leaves your browser

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com)

### Installation

```bash
git clone https://github.com/your-username/ai-code-reviewer.git
cd ai-code-reviewer
npm install
npm run dev
```

Open `http://localhost:5173`, enter your Anthropic API key, and start reviewing code.

---

## 🏗 Architecture & Design Decisions

### Custom `useCodeReview` Hook
All AI interaction is encapsulated in a single custom hook (`src/hooks/useCodeReview.ts`). This keeps the component layer clean and makes the logic independently testable.

```
useCodeReview()
  ├── reviewCode(code, language, apiKey)  → calls Claude API
  ├── state: { status, result, error }    → drives UI state machine
  └── reset()                             → clears state
```

### Structured AI Output
The Claude API is prompted to return strict JSON — no markdown, no preamble. The response is sanitized and parsed safely:

```typescript
const clean = text.replace(/```json|```/g, '').trim()
const result: ReviewSummary = JSON.parse(clean)
```

This makes the AI output fully type-safe and directly usable in React state.

### UI State Machine
The app uses a simple 4-state machine (`idle → loading → success | error`) rather than scattered boolean flags. This prevents impossible UI states.

### Component Breakdown

| Component | Responsibility |
|---|---|
| `App.tsx` | Layout, state orchestration, code editor |
| `ReviewPanel.tsx` | Renders full review result |
| `ScoreRing.tsx` | Animated SVG score visualization |
| `IssueCard.tsx` | Expandable issue with severity, description, fix |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── IssueCard.tsx       # Expandable issue card
│   ├── ReviewPanel.tsx     # Full review result layout
│   └── ScoreRing.tsx       # Animated SVG quality ring
├── hooks/
│   └── useCodeReview.ts    # Claude API integration hook
├── types/
│   └── index.ts            # Shared TypeScript interfaces
├── utils/
│   └── samples.ts          # Sample code snippets
├── App.tsx                 # Root component
├── index.css               # Global styles (CSS variables)
└── main.tsx                # Entry point
```

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 (Hooks, Strict Mode) |
| Language | TypeScript 5.3 (strict mode) |
| Build Tool | Vite 5 |
| AI | Anthropic Claude API (claude-sonnet) |
| Styling | Pure CSS with CSS variables |
| State | React useState + custom hook |

---

## 🔮 Roadmap

- [ ] Side-by-side diff view with inline annotations
- [ ] History of past reviews (localStorage)
- [ ] File upload support (drag & drop)
- [ ] Export review as PDF
- [ ] Streaming responses for real-time feedback

---

## 📄 License

MIT © [Mukesh Giri](https://linkedin.com/in/mukesh-giri-892501)
