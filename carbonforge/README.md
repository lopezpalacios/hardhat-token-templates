# 🌱 CarbonForge

> A gamified, interactive learning platform that teaches blockchain development through **CO₂ carbon certificate tokenization** — inspired by [CryptoZombies](https://cryptozombies.io/).

[![Lesson Checks](https://github.com/USER/carbonforge/actions/workflows/lesson-checks.yml/badge.svg)](https://github.com/USER/carbonforge/actions/workflows/lesson-checks.yml)

## 🎯 What is this?

CarbonForge clones the pedagogical engine of CryptoZombies but replaces zombies with **carbon credits**. Students progress through 6 chapters, writing Solidity-like code in an in-browser editor, with each step validated by regex-based checks instead of a full compiler.

## 📚 Curriculum (6 Chapters)

| Chapter | Topic | CryptoZombies Parallel | Carbon Certificate Concept |
|---------|-------|----------------------|---------------------------|
| 1 | **The Carbon Factory** | Zombie Factory | Creating carbon credit structs, minting with vintage & tonnage |
| 2 | **Ownership & Mappings** | Zombies Attack Victims | `msg.sender`, `mapping`, `require`, ownership of certificates |
| 3 | **Advanced Concepts** | Advanced Solidity | Gas optimization, time units (vintage expiry), modifiers |
| 4 | **Payments & Retirement** | Payments | `payable`, retirement (burn), withdrawal, preventing double-counting |
| 5 | **ERC-721 Carbon NFTs** | ERC721 & Collectibles | Tokenizing certificates as NFTs, `transferFrom`, `approve` |
| 6 | **Frontend & Web3** | App Front-ends | Web3.js integration, MetaMask, UI for minting/retiring |

## 🏗️ Architecture

```
carbonforge/
├── .github/workflows/lesson-checks.yml   # CI pipeline running regex checks
├── checker/                              # Python regex check engine
│   ├── check_engine.py                   # Core regex validation logic
│   └── run_checks.py                     # CLI runner for local checks
├── frontend/                             # Emulated webapp (GitHub Pages)
│   ├── index.html                        # Main app shell
│   ├── css/style.css                     # Swiss bank-style UI (red/white/black)
│   └── js/                               # Editor, lesson loader, validator
└── lessons/                              # Lesson content + per-step checks
    ├── chapter-01-carbon-factory/
    │   ├── step-01.md                    # Instruction text
    │   ├── step-01.sol                   # Starter code
    │   └── step-01.check.json            # Regex validation rules
    └── ...
```

## 🚀 How to Use

### As a Student (Webapp)
1. Visit the GitHub Pages site
2. Pick a chapter, read the narrative
3. Code in the in-browser editor
4. Click **"Check Answer"** — instant regex validation

### As a Contributor (Local)
```bash
git clone https://github.com/USER/carbonforge.git
cd carbonforge

# Run checks locally
python checker/run_checks.py --lesson chapter-01-carbon-factory --step 01
```

## ✅ Check Engine

Instead of compiling `.sol` files, we use **regex patterns** to validate:
- Syntax structure (e.g., `contract CarbonCreditFactory` exists)
- Required keywords (e.g., `struct CarbonCredit`, `mapping(address => uint)`)
- Security patterns (e.g., `require(msg.sender == owner)`)
- Forbidden patterns (e.g., no `selfdestruct` in beginner lessons)

Each `step-XX.check.json` defines:
```json
{
  "must_match": ["pattern1", "pattern2"],
  "must_not_match": ["dangerous_pattern"],
  "min_lines": 10,
  "hint": "Make sure to declare a struct named CarbonCredit"
}
```

## 🍴 How to Fork & Submit

1. **Fork** this repository to your own GitHub account (top-right *Fork* button).
2. **Enable Actions** on your fork (*Actions* tab → "I understand… enable"). The grading workflow runs automatically on every push.
3. **Clone** your fork and work through the chapters in order:
   ```bash
   git clone https://github.com/<you>/carbonforge.git
   cd carbonforge
   ```
4. **Write your solution** for each step into that step's solution file
   (`lessons/<chapter>/step-XX.sol`) — the checker reads these.
5. **Check locally before pushing:**
   ```bash
   python checker/run_checks.py --lesson chapter-01-carbon-factory --step 01   # one step
   python checker/run_checks.py --all                                          # everything
   ```
6. **Commit & push.** The **Lesson Checks** GitHub Action runs on every push/PR, grades
   all steps, and uploads `checker/results.json` as a build artifact. A green check = pass.
7. **Submit** by opening a PR back to this repo (or share your fork's Actions run link),
   depending on how your cohort collects work.

## 📊 How It's Graded

Grading is **automated and deterministic** — the same regex check engine runs locally and in CI, so there are no surprises.

- **Per step:** a step **passes** only if the solution satisfies *all* of its
  `must_match` patterns, violates *none* of its `must_not_match` patterns, and meets
  `min_lines`. Otherwise it **fails** and the `hint` is shown.
- **Per chapter:** your score is `steps passed / total steps`.
- **Overall:** `python checker/run_checks.py --all` writes `checker/results.json` with a
  pass/fail per step and a total. CI fails the run if any step fails, so a **green
  Actions badge = 100% complete**.
- **What's checked:** required syntax/keywords (e.g. `struct CarbonCredit`), security
  patterns (e.g. `require(msg.sender == owner)`), and forbidden/dangerous patterns.
- **Note:** regex checks confirm *structure*, not runtime correctness. Passing means your
  code has the right shape; you're still responsible for logic. (A `solc` compile gate may
  be added per chapter — see `CURRICULUM_REVIEW.md`.)

### Grading rubric

| Tier | Steps passed | Meaning |
|---|---|---|
| ✅ Complete | 100% | All 60 steps green |
| 🟢 Proficient | ≥ 80% | Solid grasp, minor gaps |
| 🟡 Developing | 50–79% | Core concepts, needs work |
| 🔴 Incomplete | < 50% | Revisit earlier chapters |

## 🧭 Curriculum Review

See [`CURRICULUM_REVIEW.md`](CURRICULUM_REVIEW.md) for a lesson-by-lesson gap analysis
(missing principles: reentrancy/CEI, custom errors, enums, constructors, fungible
ERC-20/1155 carbon, testing & deployment) and improvement recommendations.

## 📝 License

MIT — open source, free forever.
