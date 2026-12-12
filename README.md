<div align="center">

<img src="assets/banner.png" alt="AI Operating System UI/UX Logic Skill banner in navy and gold" width="100%">

# RichKeyRick AI Operating System UI/UX Logic Skill

A polished application shell that feels like a premium operating system, not a chaotic stack of windows guessed by an agent.

<img src="assets/logo.png" alt="RichKeyRick AI OS UI/UX Logic Skill logo" width="160">

[![Star this repository](https://img.shields.io/badge/Star-this%20repository-C9A227?style=for-the-badge)](https://github.com/richkeyricks/ai-os-ui-ux-logic-skill) [![Follow RichKeyRick](https://img.shields.io/badge/Follow-richkeyricks-0B1F3A?style=for-the-badge)](https://github.com/richkeyricks) [![Website](https://img.shields.io/badge/Website-richkeyrick.com-12294D?style=for-the-badge)](https://richkeyrick.com) [![YouTube](https://img.shields.io/badge/YouTube-%40richkeyrick-C0392B?style=for-the-badge)](https://www.youtube.com/@richkeyrick)

[![New Release](https://img.shields.io/badge/New%20Release-v1.0.0-C9A227?style=flat-square)](https://github.com/richkeyricks/ai-os-ui-ux-logic-skill/releases) [![Join Discussions](https://img.shields.io/badge/Join-Discussions-12294D?style=flat-square)](https://github.com/richkeyricks/ai-os-ui-ux-logic-skill/discussions) [![English Guide](https://img.shields.io/badge/English-Guide-2E9E6B?style=flat-square)](docs/english-guide.md) [![Quick Start](https://img.shields.io/badge/Quick-Start-0B1F3A?style=flat-square)](docs/quick-start.md) [![Core Guide](https://img.shields.io/badge/Core-Guide-C9A227?style=flat-square)](references/teaser-window-logic.md)

`AI Agent Skill` `Window Manager` `Dock and App Shell` `Icon System` `State Logic` `Design Audit` `Design Tokens` `Teaser Edition`

![GitHub stars](https://img.shields.io/github/stars/richkeyricks/ai-os-ui-ux-logic-skill?style=flat-square&color=C9A227) ![GitHub forks](https://img.shields.io/github/forks/richkeyricks/ai-os-ui-ux-logic-skill?style=flat-square&color=12294D) ![License](https://img.shields.io/badge/license-teaser-0B1F3A?style=flat-square) ![Status](https://img.shields.io/badge/status-v1.0.0-2E9E6B?style=flat-square)

</div>

---

## 1. First-Screen Star Image

<img src="assets/star-awal.png" alt="First-screen star artwork for the AI Operating System UI/UX Logic Skill" width="100%">

The first screen must prove the shell in seconds: one clear focal point, a readable hierarchy, and no window competing for attention without a reason.

## 2. Vision

This skill teaches an AI agent to build an operating-system-style interface as a coherent product: a window manager with predictable focus, a dock that always explains where the user is, an app shell with consistent chrome, an icon system with one visual language, and state logic that survives minimize, maximize, restore, and reload. The goal is not decoration. The goal is an interface whose behavior can be predicted, tested, and audited.

## 3. Mathematical Foundation

Window geometry is treated as a contract. Every window has a rectangle `(x, y, width, height)`, a minimum size, a z-order rank, and a state. Placement follows three rules: keep the title bar reachable, keep at least one edge visible for recovery, and never let a restored window jump to a different position. Focus is a total order: exactly one window is active, and the active window is always the topmost interactive window. Dock magnification, snapping zones, and cascade offsets are derived from constants, not hand-tuned guesses, so the same input always produces the same layout.

## 4. Ecosystem

The shell sits inside a wider RichKeyRick ecosystem of agent skills: product definition, design systems, icon generation, motion, and release auditing. This repository is the public teaser layer. It shows the window logic, the audit matrix, and the evidence format, while the full edition carries the complete rule set, templates, and worked examples.

## 5. Core Engineering Pillars

- **Window manager:** open, close, minimize, maximize, restore, drag, resize, snap, and cascade with one state machine.
- **Dock and app shell:** running indicators, pinned apps, badges, and a menu bar that reflects the active app.
- **Icon system:** one grid, one stroke weight, one corner radius, and readable silhouettes at small sizes.
- **State logic:** a single source of truth for windows, focus, and preferences, persisted and restored safely.
- **Design audit:** measurable checks for contrast, spacing, hierarchy, and interaction states before release.

## 6. Performance and Feature Matrix

| Capability | Teaser edition | Full edition |
| --- | --- | --- |
| Window state machine | Core states shown | Complete transition table |
| Dock behavior | Indicators and pinning | Magnification and badges in depth |
| Icon rules | Grid and sizing basics | Full icon production pipeline |
| Audit matrix | Public checklist | Scored audit with thresholds |
| Templates | Example documents | Production templates |
| Examples | Transition and state samples | Complete reference shell |

Performance targets: first interaction under one second on a mid-range laptop, drag at display refresh rate, and no layout shift when a window changes state.

## 7. System Architecture

<img src="assets/flow.png" alt="System architecture flow for the window manager, dock, and app shell" width="100%">

```mermaid
flowchart LR
    User[User input] --> Shell[App shell]
    Shell --> WM[Window manager]
    WM --> State[(Window state store)]
    State --> Dock[Dock and indicators]
    State --> Render[Window rendering]
```

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Open: launch
    Open --> Minimized: minimize
    Minimized --> Open: restore
    Open --> Maximized: maximize
    Maximized --> Open: restore
    Open --> Closed: close
```

```mermaid
sequenceDiagram
    participant U as User
    participant D as Dock
    participant W as Window manager
    participant S as State store
    U->>D: Click app icon
    D->>W: Request focus or launch
    W->>S: Update focus order
    S-->>W: New top window
    W-->>U: Window raised and focused
```

## 8. Decision Table and Experiment Contract

| Situation | Decision | Reason |
| --- | --- | --- |
| App already open | Focus its window | Never spawn duplicates silently |
| Window minimized | Restore, then focus | Predictable recovery |
| Drag beyond edge | Clamp title bar | Window stays reachable |
| Two windows overlap | Raise the focused one | One active window rule |
| State file corrupted | Fall back to defaults | Shell must always boot |

Experiment contract: every shell change states a hypothesis, one measurable outcome, and a rollback path before it ships. A change without a measurement is an opinion, not an experiment.

## 9. Technology Matrix

| Layer | Choice | Why |
| --- | --- | --- |
| Interface | Semantic HTML and modern CSS | Accessible chrome, predictable layout |
| Logic | TypeScript state machine | Typed window states and transitions |
| Motion | Transform and opacity only | Smooth drag without layout thrash |
| Persistence | Local storage with schema version | Safe restore across reloads |
| Audit | Scripted checks plus visual review | Evidence, not impressions |

## 10. Evidence: Dashboard and Audit Matrix

<img src="assets/dashboard.png" alt="Evidence dashboard for shell quality metrics" width="100%">

<img src="assets/matriks.png" alt="Audit matrix scoring window, dock, icon, and state quality" width="100%">

Evidence beats claims. The dashboard tracks focus correctness, restore accuracy, icon legibility, and contrast. The audit matrix scores each pillar so a release decision is a number with a threshold, not a feeling.

## 11. Repository Layout

```text
ai-os-ui-ux-logic-skill/
|-- assets/        Banner, logo, flow, dashboard, matrix, star artwork (8 images)
|-- checklists/    Release audit checklist
|-- community/     Discussion guide
|-- data/          Audit matrix data
|-- docs/          Quick start and English guide
|-- examples/      Transition and state examples
|-- i18n/          English edition notes
|-- references/    Core window logic reference
|-- scripts/       Audit checker script
|-- templates/     Product and design document examples
|-- CHANGELOG.md
|-- LICENSE.md
`-- README.md
```

Ten folders and twenty-three files: every folder has one job, and every file earns its place.

## 12. Quick Start

1. Read [docs/quick-start.md](docs/quick-start.md) for the five-minute path.
2. Study [references/teaser-window-logic.md](references/teaser-window-logic.md) for the core window rules.
3. Run the checklist in [checklists/audit-teaser.md](checklists/audit-teaser.md) against your shell.
4. Compare your state shape with [examples/example-state.json](examples/example-state.json).
5. Score the result with [data/audit-matrix.csv](data/audit-matrix.csv).

## 13. Roadmap

- **v1.0.0:** Public teaser with window logic, audit matrix, and evidence format.
- **Next:** Deeper dock behavior, snap zones, and keyboard window control.
- **Later:** Multi-workspace support, theming tokens, and a reference shell release.

## 14. Who Pays and Pricing

This public teaser is free. It exists so builders can judge the quality before paying anything. The full edition is a paid skill for people shipping agent-built operating-system interfaces commercially.

| Edition | Price | For whom |
| --- | --- | --- |
| Public teaser | Free | Evaluating the approach |
| Full skill | $19 | Individual builders |
| Team license | $49 | Small product teams |
| Commercial license | $149 | Companies shipping a product |

## 15. FAQ

**Is this a complete operating system?** No. It is a UI/UX logic skill for building an operating-system-style shell.

**Can an AI agent follow it without a human designer?** Yes. The rules are written as decisions, constants, and checks an agent can execute and verify.

**Does the teaser include the full rule set?** No. The teaser shows the structure and core logic; the full edition carries the complete rules and templates.

**Which stack does it require?** None. The logic is framework-independent; examples use TypeScript shapes.

## 16. License

This teaser is shared for evaluation and learning. Commercial use of the full skill requires a paid license. See [LICENSE.md](LICENSE.md) for the exact terms.

## 17. Work with RichKeyRick

RichKeyRick builds agent skills, product systems, and interface logic for founders and teams. Start at [richkeyrick.com](https://richkeyrick.com), watch the process on [YouTube](https://www.youtube.com/@richkeyrick), or open a discussion in this repository.

## 18. Source Attribution

Created by RichKeyRick. Banner, logo, diagrams, dashboard, matrix, and star artwork in `assets/` were produced for this repository. Badge images are served by shields.io. No third-party code is included in this teaser.

## 19. Closing Star Image

<img src="assets/star-penutup.png" alt="Closing star artwork for the AI Operating System UI/UX Logic Skill" width="100%">

If this teaser helped you think more clearly about shell design, star the repository and follow RichKeyRick for the full edition.

[![Star this repository](https://img.shields.io/badge/Star-ai--os--ui--ux--logic--skill-12294D?style=for-the-badge)](https://github.com/richkeyricks/ai-os-ui-ux-logic-skill) [![Follow RichKeyRick](https://img.shields.io/badge/Follow-%40richkeyricks-C9A227?style=for-the-badge)](https://github.com/richkeyricks)

## 20. Copyright

Copyright (c) 2026 RichKeyRick. All rights reserved.
