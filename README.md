# Shellbound — Hollow Knight Companion

**Shellbound** is a 100% static, offline-ready web companion for **Hollow Knight**. Bundled with local artwork, lore, boss strategies, charm synergies, and an interactive map of Hallownest, it runs with zero external runtime dependencies—whether hosted on GitHub Pages or opened directly from disk via `file://`.

**Live Demo:** [https://jimadw.github.io/Shellbound/](https://jimadw.github.io/Shellbound/)

---

## Key Features

### 1. Hunter's Archive
A fast, searchable master-detail codex covering **106 bundled Hallownest entries** across **16 areas**:
- **46 Bosses** (Story, Optional, Dream, and Godhome encounters with HP, tiers, lore quotes, and attack lists)
- **42 Charms** (notch costs, categories, acquisition notes, Fragile/Unbreakable lineage, and lore)
- **18 Spells & Abilities** (6 Spells, 3 Nail Arts, 6 Movement abilities, and 3 Dream Tools)
- Curated featured landing view, instant keyword search, area and category filters, quick-try chips, and one-click cross-links (**Plan Fight**, **Equip on Bench**, **Locate on Map**).

### 2. Godhome Tactician (Boss Advisor)
A stage-aware battle planner for every boss in Hallownest:
- **Hybrid Tactics Engine:** Combines **30 hand-curated boss guides** with a **9-tag tactical synthesis engine** so all 46 bosses provide tailored combat advice.
- **Playthrough Stage Presets:** Switch between **Early Game (4 Notches)**, **Mid Game (8 Notches)**, and **Late Game / Godhome (11 Notches)** for realistic gear expectations and stage-gated charm loadouts.
- **Actionable Breakdowns:** Combat tempo, safe healing windows, Nail vs. Spell ratios, key attack counters, and one-click **Load on Bench** handoff.

### 3. The Charm Bench (Build & Loadout Evaluator)
An interactive charm loadout builder and live build rater:
- **Notch Budget & Authentic Overcharming:** Tune capacity from **3 to 11 Notches** with visual sockets. Supports Hollow Knight's Overcharmed rule (at least 1 empty notch required to overcharm, triggering a **2× damage taken** warning) and automatic mutual-exclusion swaps (`Kingsoul` ↔ `Void Heart`, `Grimmchild` ↔ `Carefree Melody`).
- **Synergy & Anti-Synergy Detection:** Evaluates **22 rules** (**18 positive synergies** and **4 anti-synergy/utility warnings**).
- **Live Build Rating:** Computes a **0–100 score**, letter grade (**S / A / B / C**), build archetype classification, and actionable strengths/weaknesses diagnostics.
- **Persistent State:** Automatically saves your selected stage, notch capacity, and equipped charms to `localStorage`.

### 4. Hallownest Map
Percentage-positioned tactical cartography overlaid on the bundled map of Hallownest (`./assets/hallownest-map.jpg`):
- **106 Interactive Pins** (**79 exact landmark placements** plus deterministic per-region grid placement for remaining items).
- Toggleable **Boss**, **Charm**, and **Spell & Upgrade** layers, a 16-region directory, **1.0×–2.2×** zoom controls, touch/scroll panning, and a contextual pin footer with direct jumps to the Archive, Tactician, or Charm Bench.

---

## Offline & Local Usage

Shellbound requires **no build step, no bundler, and no backend server**.

### Option A: Open Directly (`file://`)
1. Download or clone the repository.
2. Double-click `index.html` to open it in any modern browser.

All datasets (`data/hk-bundle.js`, `data/app-data.js`) and artwork (`assets/`) are loaded via relative `./` paths without `fetch()` calls, so the full app works offline directly from disk.

### Option B: Run a Local Static Server
If you prefer serving over HTTP:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` (or the port printed by `serve`).

---

## Project Structure

```text
.
├── index.html              # Single-page app shell, sticky header, view panels & script order
├── favicon.svg             # Vessel mask SVG favicon
├── LICENSE                 # MIT License
├── README.md               # Project overview (this file)
├── DOCUMENTATION.md        # Comprehensive technical documentation
├── css/
│   ├── tokens.css          # Design tokens (palette, hairlines, typography, motion, scrollbars)
│   ├── layout.css          # Sticky header, Companion Worlds menu, split grids & breakpoints
│   └── components.css      # Surfaces, CustomSelect, art frames, bench, rater & map overlays
├── data/
│   ├── hk-bundle.js        # Bundled offline dataset (window.HK_DATA: 16 areas, 46 bosses, 42 charms, 18 skills)
│   └── app-data.js         # Curated guides, tag rules, synergies, stages, map regions & pins (window.APP_DATA)
├── js/
│   ├── state.js            # Reactive store, localStorage persistence, renderArt & CustomSelect
│   ├── engine-tactics.js   # Hybrid Boss Advisor strategy & stage-gated loadout engine
│   ├── engine-bench.js     # Notch/Overcharm rules, synergy detection & build rater engine
│   ├── view-archive.js     # Hunter's Archive master-detail view
│   ├── view-tactician.js   # Godhome Tactician view
│   ├── view-bench.js       # Charm Bench & live build rater view
│   ├── view-map.js         # Hallownest interactive map view
│   └── main.js             # App bootstrap, mode routing, dropdowns, mobile drawer & toasts
└── assets/
    ├── hallownest-map.jpg  # Bundled Hallownest world map (1600×1130)
    ├── bosses/             # 46 local WebP boss portraits
    ├── charms/             # 42 local WebP charm icons
    └── skills/             # 18 local WebP spell, Nail Art & ability icons
```

---

## Companion Worlds

Shellbound is part of a family of static, offline-ready game companions accessible directly from the header's **Hallownest** world switcher:

| Companion | World / Game | Status | Live Link |
| :--- | :--- | :--- | :--- |
| **Shellbound** | Hollow Knight (Hallownest) | Live (Current) | [https://jimadw.github.io/Shellbound/](https://jimadw.github.io/Shellbound/) |
| **Gracebound** | Elden Ring | Live | [https://jimadw.github.io/Gracebound/](https://jimadw.github.io/Gracebound/) |
| **Soulbound** | Dark Souls Trilogy | Live | [https://jimadw.github.io/Soulbound/](https://jimadw.github.io/Soulbound/) |
| **Guiltbound** | Blasphemous 1 & 2 | Live | [https://jimadw.github.io/Guiltbound/](https://jimadw.github.io/Guiltbound/) |

---

## Documentation & License

- For full technical architecture, data schemas, scoring formulas, CSS design tokens, and maintenance instructions, see [`DOCUMENTATION.md`](./DOCUMENTATION.md).
- Released under the [MIT License](./LICENSE).
