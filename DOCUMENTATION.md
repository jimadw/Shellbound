# Shellbound — Technical Documentation

This document describes the architecture, file layout, data schemas, core engines, state persistence, UI/design system, and maintenance workflow of **Shellbound** (Hollow Knight Companion), strictly reflecting the current workspace implementation.

---

## 1. Architecture Overview

Shellbound is a **100% static, zero-dependency, offline-first single-page application (SPA)** built with semantic HTML5, modular CSS3, and vanilla ES5-compatible JavaScript wrapped in IIFEs.

### Key Architectural Characteristics
- **Zero External Runtime Dependencies:** No frameworks, bundlers, CDN stylesheets, external web fonts, or runtime `fetch()` requests. Every dataset, icon, boss portrait, and map asset is bundled locally and referenced via relative `./` paths.
- **`file://` Compatibility:** Because data files are loaded as classic `<script>` tags attaching to `window` rather than ES modules or JSON XHR fetches, double-clicking `index.html` works without CORS errors. Storage reads/writes are wrapped in `try/catch` blocks so restricted `file://` privacy settings fail gracefully.
- **Global Namespace Design:**
  - `window.HK_DATA` — Pre-bundled Hollow Knight reference catalog (`data/hk-bundle.js`).
  - `window.APP_DATA` — Curated tactics, stage budgets, charm synergies, companion worlds, and map coordinates/pins (`data/app-data.js`).
  - `window.HKApp` — Application namespace populated across `js/*.js`:
    - `HKApp.State` — Reactive pub/sub state store and cross-view actions (`js/state.js`).
    - `HKApp.renderArt` & `HKApp.CustomSelect` — Shared UI helpers (`js/state.js`).
    - `HKApp.TacticsEngine` — Hybrid boss strategy engine (`js/engine-tactics.js`).
    - `HKApp.BenchEngine` — Notch/Overcharm and build-rating engine (`js/engine-bench.js`).
    - `HKApp.Views.{Archive, Tactician, Bench, Map}` — View modules with `mount(root)` and `render(root, state)` lifecycles.
- **Reactive Rendering Cycle:** On `DOMContentLoaded`, `js/main.js` mounts all four `<section class="view-panel">` views once, subscribes `renderApp(state)` to `HKApp.State`, and on every state change toggles panel visibility and re-renders only the active view plus navigation indicators and status toasts.

### Script Loading Order (`index.html`)
Scripts are loaded synchronously at the bottom of `<body>` in strict dependency order:

| Order | File | Global / Namespace Provided | Depends On |
| :---: | :--- | :--- | :--- |
| 1 | `./data/hk-bundle.js` | `window.HK_DATA` | None |
| 2 | `./data/app-data.js` | `window.APP_DATA` (computes `mapPins` immediately) | `window.HK_DATA` |
| 3 | `./js/state.js` | `HKApp.State`, `HKApp.renderArt`, `HKApp.CustomSelect` | `HK_DATA`, `APP_DATA` |
| 4 | `./js/engine-tactics.js` | `HKApp.TacticsEngine` | `HK_DATA`, `APP_DATA` |
| 5 | `./js/engine-bench.js` | `HKApp.BenchEngine` | `HK_DATA`, `APP_DATA` |
| 6 | `./js/view-archive.js` | `HKApp.Views.Archive` | `HK_DATA`, `HKApp.State`, `HKApp.renderArt`, `HKApp.CustomSelect` |
| 7 | `./js/view-tactician.js` | `HKApp.Views.Tactician` | `HK_DATA`, `APP_DATA`, `HKApp.State`, `HKApp.TacticsEngine`, `HKApp.BenchEngine`, `HKApp.renderArt` |
| 8 | `./js/view-bench.js` | `HKApp.Views.Bench` | `HK_DATA`, `HKApp.State`, `HKApp.BenchEngine`, `HKApp.CustomSelect` |
| 9 | `./js/view-map.js` | `HKApp.Views.Map` | `APP_DATA`, `HKApp.State`, `HKApp.renderArt`, `HKApp.CustomSelect` |
| 10 | `./js/main.js` | App bootstrap & shell event delegation | `APP_DATA`, `HKApp.State`, `HKApp.Views.*` |

---

## 2. File & Directory Reference

### Root Files
- `index.html` — Application shell containing the sticky `<header class="site-header">`, desktop segmented mode tabs, `Hallownest` Companion Worlds dropdown, mobile hamburger drawer, four `<section class="view-panel">` containers (`#view-archive`, `#view-tactician`, `#view-bench`, `#view-map`), footer, `#status-toast`, and ordered `<script>` tags.
- `favicon.svg` — Inline-compatible 64×64 SVG Vessel mask favicon (`#07090d` background, `#88d4f7` halo ring, `#e8e6e1` mask).
- `LICENSE` — MIT License (Copyright 2026 Antoniadis Dimitrios).

### Stylesheets (`css/`)
- `css/tokens.css` — `:root` custom properties (Obsidian/Soul palette, borders, radii, font stacks, nav height, transitions), base resets, cursor/disabled rules, hidden number-input spinners, focus-visible ring, custom dark scrollbars, and tabular-numeral utilities.
- `css/layout.css` — Sticky header, segmented desktop navigation, editorial `worlds-trigger` / `worlds-menu` dropdown, mobile header controls and slide-down drawer, main container, 4 master-detail split grids (`.split-archive`, `.split-tactician`, `.split-bench`, `.split-map`), footer, toast positioning, and responsive media queries (tablet, mobile portrait, mobile landscape).
- `css/components.css` — `.hk-surface` panels, search inputs, `.hk-select-*` custom dark select widget, filter pills, buttons/badges, `.entity-art` frames, archive row/detail cards, tactician boss list & stage sheet, charm bench notch sockets/tiles/rater panel, and percentage-positioned Hallownest map overlays/pins/tooltips.

### Data Files (`data/`)
- `data/hk-bundle.js` — Offline Hollow Knight compendium (`window.HK_DATA`): `meta`, **16** `areas`, **46** `bosses`, **42** `charms`, and **18** `skills`.
- `data/app-data.js` — Application intelligence & cartography (`window.APP_DATA`): **3** `otherWorlds`, **3** `stages`, **30** curated `bossGuides`, **9** `tagTactics`, **22** `synergies`, **16** `mapRegions`, **79** `EXACT_PIN_COORDS`, and **106** generated `mapPins`.

### JavaScript Modules (`js/`)
- `js/state.js` — Central reactive store (`HKApp.State`), `localStorage` persistence (`shellbound_state_v1`), cross-view navigation helpers, `HKApp.renderArt`, and `HKApp.CustomSelect`.
- `js/engine-tactics.js` — `HKApp.TacticsEngine.resolveStrategy(boss, stageKey)` returning curated or tag-synthesized combat strategies and stage-filtered charm loadouts.
- `js/engine-bench.js` — `HKApp.BenchEngine` providing `getCharmMap`, `getCharm`, `applyToggle` (notch/overcharm/mutual-exclusion logic), and `evaluateBuild` (synergies, archetype, 0–100 score, grade, diagnostics).
- `js/view-archive.js` — Hunter's Archive view featuring 14 curated featured IDs on initial load, live text/area/category filtering, sticky detail card, and mobile scroll-to-detail focus.
- `js/view-tactician.js` — Godhome Tactician view with searchable boss picker, Early/Mid/Late stage toggle, strategy sheet, and one-click `Load on Bench`.
- `js/view-bench.js` — Charm Bench view with notch stepper (`3–11`), visual sockets, overcharmed banner, equipped pill strip, filterable charm grid, and live build rater sidebar.
- `js/view-map.js` — Hallownest Map view with zoom (`1.0×–2.2×`), scrollable viewport, percentage pins with edge-aware hover labels, pin detail footer, layer toggles, and 16-region directory.
- `js/main.js` — DOMContentLoaded bootstrapper wiring mode tabs, brand button, Companion Worlds menu, mobile drawer, Escape/outside-click dismissal, and toast notifications.

### Local Assets (`assets/`)
| Path | Count | Format | Purpose |
| :--- | :---: | :--- | :--- |
| `assets/hallownest-map.jpg` | 1 | JPEG (`1600×1130`) | Base Hallownest map image for percentage pin overlay |
| `assets/bosses/` | 46 | WebP | Boss portraits referenced by `boss.image` |
| `assets/charms/` | 42 | WebP | Charm icons referenced by `charm.image` |
| `assets/skills/` | 18 | WebP | Spell, Nail Art, Movement, and Dream Tool icons referenced by `skill.image` |

---

## 3. Data Schemas

All counts and field names below are verified directly against `data/hk-bundle.js` and `data/app-data.js`.

### 3.1 `window.HK_DATA` (`data/hk-bundle.js`)

#### `HK_DATA.meta`
```js
{
  source: "HallownestAPI (v1) + Curated Hollow Knight Compendium",
  generatedAt: "2026-12-15",
  counts: { areas: 16, bosses: 46, charms: 42, skills: 18 },
  mapImage: "./assets/hallownest-map.jpg"
}
```

#### `HK_DATA.areas` (16 entries)
```js
{
  id: String,   // e.g. "greenpath", "city-of-tears", "godhome"
  name: String, // Display name, e.g. "Greenpath"
  tier: String  // "Surface" | "Upper Caverns" | "Heart of Hallownest" | "Sunken Depths" | "The Void" | "Dream Strata"
}
```

#### `HK_DATA.bosses` (46 entries)
Tier breakdown: **12 Story**, **14 Optional**, **13 Dream**, **7 Godhome**.
```js
{
  id: String,          // Slug matching assets/bosses/<id>.webp & bossGuides key
  name: String,        // Display name
  category: "boss",    // Constant discriminator for Archive filtering
  areaId: String,      // Matches HK_DATA.areas[].id
  areaName: String,    // Area display name
  subArea: String|null,// Optional sub-location (e.g. "Godhome")
  hp: Number,          // Hit points (numeric)
  optional: Boolean,   // Core progression vs. optional encounter
  tier: String,        // "Story" | "Optional" | "Dream" | "Godhome"
  tags: String[],      // Keys from APP_DATA.tagTactics (e.g. ["fast", "aerial"])
  summary: String,     // Concise encounter overview
  loreQuote: String,   // Journal/lore excerpt
  loreSource: String,  // Attribution (e.g. "The Hunter", "Godseeker")
  rewards: String[],   // Progression/item rewards
  attacks: String[],   // Notable attack names
  image: String        // "./assets/bosses/<id>.webp"
}
```

#### `HK_DATA.charms` (42 entries)
Type breakdown: **14 survival**, **9 nail**, **5 utility**, **5 soul**, **3 spell**, **3 mobility**, **3 summon**.
```js
{
  id: String,                 // Slug matching assets/charms/<id>.webp
  name: String,               // Display name
  category: "charm",          // Constant discriminator
  fragileSubtitle: String|null,// Present on Unbreakable Heart, Greed, and Strength
  exclusiveWith: String[],    // Mutually exclusive charm IDs (see below)
  notchCost: Number,          // 0–5 (void-heart is the sole 0-notch charm)
  charmType: String,          // "nail" | "spell" | "soul" | "survival" | "mobility" | "summon" | "utility"
  areaId: String,             // Matches HK_DATA.areas[].id
  areaName: String,           // Area display name
  subArea: String|null,       // Optional sub-location
  location: String,           // Acquisition description
  effect: String,             // Mechanical effect
  summary: String,            // Tactical/gameplay summary
  loreQuote: String,          // Inscription excerpt
  loreSource: String,         // Attribution (e.g. "Charm Inscription")
  inventoryOrder: Number,     // In-game inventory ordering index
  image: String               // "./assets/charms/<id>.webp"
}
```
- **Mutually Exclusive Pairs:** `kingsoul` (5 notches) ↔ `void-heart` (0 notches), and `grimmchild` (2 notches) ↔ `carefree-melody` (3 notches).
- **Fragile/Unbreakable Variants:** `unbreakable-heart`, `unbreakable-greed`, and `unbreakable-strength` carry a `fragileSubtitle` noting their Fungal Wastes Fragile origin.

#### `HK_DATA.skills` (18 entries)
Type breakdown: **6 Spell**, **3 Nail Art**, **6 Movement**, **3 Dream Tool**.
```js
{
  id: String,           // Slug matching assets/skills/<id>.webp
  name: String,         // Display name
  category: "skill",    // Constant discriminator
  skillType: String,    // "Spell" | "Nail Art" | "Movement" | "Dream Tool"
  soulCost: Number,     // 33 for Spells, 0 for Nail Arts / Movement / Dream Tools
  damage: String,       // Descriptive damage string (e.g. "80 (120 w/ Shaman Stone)")
  areaId: String,       // Matches HK_DATA.areas[].id
  areaName: String,     // Area display name
  subArea: String|null, // Optional sub-location
  acquisition: String,  // How/where to obtain
  effect: String,       // Short mechanical effect
  summary: String,      // Detailed usage summary
  loreQuote: String,    // Lore excerpt
  loreSource: String,   // Attribution
  upgradeOf: String|null,  // Base skill ID if upgraded (e.g. "howling-wraiths")
  upgradesTo: String|null, // Upgraded skill ID if base form
  image: String         // "./assets/skills/<id>.webp"
}
```

> **Note on Nail Upgrades:** Nail Arts (`great-slash`, `dash-slash`, `cyclone-slash`) live in `HK_DATA.skills` (`skillType: "Nail Art"`). Physical Nail upgrade tiers (*Old/Sharpened Nail*, *Channelled/Coiled Nail*, *Pure Nail*) are modeled as stage context inside `APP_DATA.stages[stageKey].gearSummary` rather than a separate `nails` collection.

---

### 3.2 `window.APP_DATA` (`data/app-data.js`)

#### `APP_DATA.stages` (3 progression presets)
| Key | Label | `notchBudget` | `gearSummary` |
| :--- | :--- | :---: | :--- |
| `early` | Early Game | `4` | `4 Notches · Old/Sharpened Nail · Vengeful Spirit · Mothwing Cloak` |
| `mid` | Mid Game | `8` | `8 Notches · Channelled/Coiled Nail · Monarch Wings · Desolate Dive` |
| `late` | Late Game / Godhome | `11` | `11 Notches · Pure Nail · Shade Cloak · Dark Spells · Unbreakable Charms` |

#### `APP_DATA.synergies` (22 rules: 18 `positive`, 4 `warning`)
```js
{
  id: String,      // Unique rule ID
  name: String,    // Display title
  charms: String[],// All charm IDs required to activate the rule (1 or 2 IDs)
  type: String,    // "positive" | "warning"
  bonus: String    // Effect or anti-synergy explanation
}
```
The 4 `warning` rules flag `jonis-blessing` paired with `quick-focus`, `deep-focus`, or `shape-of-unn`, plus `wayward-compass` equipped in a combat build.

#### `APP_DATA.bossGuides` (30 curated guides)
Keyed by `boss.id`:
```js
{
  difficulty: String,     // "Low" | "Moderate" | "High" | "Extreme"
  tempo: String,          // Combat pacing guidance
  healingWindows: String, // Safe Focus timing
  nailVsSpell: String,    // Recommended Nail/Spell ratio & usage
  keyAttacks: [{ name: String, counter: String }],
  stageLoadouts: { early: String[], mid: String[], late: String[] }, // Charm ID arrays
  stageNotes: { early: String, mid: String, late: String }
}
```

#### `APP_DATA.tagTactics` (9 tag profiles)
Keys: `aerial`, `fast`, `heavy-hitter`, `spawns-adds`, `ground-control`, `dream-boss`, `teleporter`, `projectile-heavy`, `hazard-arena`.
```js
{
  label: String,
  tempoTip: String,
  healTip: String,
  spellTip: String,
  attacks: [{ name: String, counter: String }],
  preferredCharms: String[]
}
```

#### `APP_DATA.mapRegions` (16 regions) & `APP_DATA.mapPins` (106 generated pins)
- Each `mapRegions` entry defines a percentage bounding box `{ id, name, tier, x1, y1, x2, y2 }` aligned to `assets/hallownest-map.jpg` (`1600×1130`).
- `EXACT_PIN_COORDS` maps **79** iconic entity IDs (all **46** bosses + **33** key charms/skills) to exact `[x%, y%]` coordinates.
- `generateMapPins(window.HK_DATA)` runs at script load time to create **106** pin objects (`46 boss`, `42 charm`, `18 skill`) with `{ id, name, kind, regionId, tier, subArea, hp, notchCost, soulCost, image, x, y }`. Any entity without an entry in `EXACT_PIN_COORDS` (**27** remaining charms/skills) is distributed evenly inside its region's bounding box using an aspect-ratio-aware grid calculation.

#### `APP_DATA.otherWorlds` (3 live companion worlds)
```js
{
  id: String,       // "elden-ring" | "guiltbound" | "soulbound"
  title: String,    // "Gracebound" | "Guiltbound" | "Soulbound"
  subtitle: String, // "Elden Ring" | "Blasphemous 1 & 2" | "Dark Souls Trilogy"
  url: String,      // GitHub Pages URL
  live: Boolean,    // Renders <a> when true, disabled <button> when false
  badge: String     // "Live"
}
```

---

## 4. Core Engines & State

### 4.1 Charm Bench & Build Evaluator (`js/engine-bench.js` → `HKApp.BenchEngine`)

#### Equip / Unequip & Overcharmed Rules (`applyToggle(charmId, equippedIds, notchCap)`)
1. **Unequip:** If `charmId` is already equipped, removes it and recalculates `isOvercharmed = postUsed > notchCap`.
2. **Mutual Exclusion:** If `target.exclusiveWith` matches any equipped charm, the conflicting charm is automatically removed first (recording a swap note).
3. **Overcharm Gating (Authentic Hollow Knight Mechanic):**
   - If `currentUsed > notchCap` (already overcharmed), adding another charm is rejected (`ok: false`).
   - If `currentUsed === notchCap` and `target.notchCost > 0` (zero empty notches left), adding is rejected (`ok: false`).
   - If at least **1 empty notch** remains (`currentUsed < notchCap`), *any* charm may be equipped; if `currentUsed + target.notchCost > notchCap`, the build enters **Overcharmed** (`action: 'overcharm'`), flagging the last equipped charm as `overcharmTriggerId` and warning of **2× Mask damage taken**.
   - 0-notch charms (`void-heart`) can always be equipped when not already overcharmed.

#### Build Evaluation & Scoring (`evaluateBuild(equippedIds, notchCap)`)
- **Empty Bench:** Returns `grade: 'C'`, `score: 0`, `archetype: 'Unattuned Vessel'`.
- **Synergy Detection:** Iterates `APP_DATA.synergies`; any rule whose `charms` array is fully present in `equippedSet` is pushed to `warnings` (`type === 'warning'`) or `activeSynergies` (`type === 'positive'`).
- **Archetype Classification:** Aggregates notch investment per `charmType` (`spellPower = typeNotches.spell + typeNotches.soul * 0.65`) and classifies in priority order:
  1. `Hallownest Explorer` (`utility >= 3` and `nail + spell <= 2`)
  2. `Overcharmed Glass Cannon` (`isOvercharmed` and `nail >= 5 || spell >= 5`)
  3. `Weaver & Brood Summoner` (`summon >= 4`)
  4. `Spellblade Hybrid` (`nail >= 5 && spell >= 4`)
  5. `Nail Master` (`nail >= spell && nail >= survival && nail >= 3`)
  6. `Soul Caster` (`spell > nail && spell >= survival && spell >= 3`)
  7. `Resilient Survivalist` (`survival >= 4`)
  8. `Balanced Wanderer` (fallback)
- **Score Formula (clamped `12..99`):**
  - Base score: `40`
  - Notch utilization: `+ Math.round(Math.min(1, totalUsed / Math.max(1, notchCap)) * 24)` (up to `+24`)
  - Active positive synergies: `+ Math.min(20, activeSynergies.length * 10)` (up to `+20`)
  - Core combat charm bonuses:
    - `unbreakable-strength`: `+7`
    - `quick-slash`: `+7`
    - `shaman-stone`: `+7`
    - `mark-of-pride` or `longnail`: `+4`
    - `spell-twister`, `soul-catcher`, or `grubsong`: `+4`
    - `quick-focus` or `unbreakable-heart`: `+3`
  - Penalties:
    - Each active warning synergy: `-14`
    - `gathering-swarm` or `unbreakable-greed`: `-5`
    - `heavy-blow` without `quick-slash`: `-4`
    - Overcharmed state: `-10`
- **Grade Thresholds:** `S` (`>= 86`), `A` (`>= 72`), `B` (`>= 55`), `C` (`< 55`).
- **Diagnostics:** Generates contextual `strengths` and `weaknesses` bullets covering synergy counts, Nail/Spell/Soul/Survival balance, unused notches (`totalUsed < notchCap - 1`), Overcharmed risk, and active anti-synergy warning messages.

---

### 4.2 Godhome Tactician Boss Advisor (`js/engine-tactics.js` → `HKApp.TacticsEngine`)

`resolveStrategy(boss, stageKey)` operates as a two-tier hybrid engine:
1. **Curated Path (`source: 'curated'`):** If `boss.id` exists in `APP_DATA.bossGuides` (30 major/iconic bosses), returns its hand-written `difficulty`, `tempo`, `healingWindows`, `nailVsSpell`, `keyAttacks`, and stage-specific `stageLoadouts[stageKey]` + `stageNotes[stageKey]`.
2. **Tag-Synthesized Fallback (`source: 'generated'`):** For the remaining 16 bosses:
   - Combines primary and secondary tag profiles from `APP_DATA.tagTactics` (`boss.tags[0]` and `boss.tags[1]`, defaulting to `ground-control`).
   - Computes threat difficulty (`Low` / `Moderate` / `High`; `zote-the-mighty` forced to `Low`; `hp >= 1100` → `High`; `hp >= 900` or `heavy-hitter`/`dream-boss` → `Moderate`; `hp >= 350` → `Moderate`).
   - Maps up to 3 `boss.attacks` to counter advice from matching tag rules.
   - Calls `buildDynamicLoadout(tags, stageKey)` which gathers `preferredCharms` from each boss tag, appends stage staples, enforces stage-availability gates (`earlyBlocked` excludes 8 late charms such as `quick-slash`, `sharp-shadow`, `unbreakable-strength`, `mark-of-pride`, `hiveblood`, `kingsoul`, `void-heart`, `carefree-melody`; `midBlocked` excludes `kingsoul` and `void-heart`), skips 0-notch charms, and greedily fills up to `APP_DATA.stages[stageKey].notchBudget`.

Clicking **Load on Bench** invokes `HKApp.State.loadBuildOnBench(recommendedCharmIds, stageBudget, boss.name, stageLabel)`, adjusting the Bench's notch cap to the stage budget, equipping the validated charm IDs, displaying a status banner, persisting to `localStorage`, and switching directly to the Charm Bench view.

---

### 4.3 Central State & `localStorage` Persistence (`js/state.js` → `HKApp.State`)

#### Persistence
- **Storage Key:** `shellbound_state_v1`
- **Persisted Fields:** Only `{ stage, notchCap, equippedIds }` are written on changes to the Tactician stage or Charm Bench.
- **Default Initial State** (when storage is empty or unavailable):
  - `activeMode`: `'archive'`
  - `archive`: `{ query: '', category: 'all', area: 'all', showAll: false, selectedId: 'hornet-protector', pendingFocus: false }`
  - `tactician`: `{ bossId: 'hornet-protector', stage: 'mid', searchQuery: '' }`
  - `bench`: `{ notchCap: 8, equippedIds: ['unbreakable-strength', 'shaman-stone', 'spell-twister'], searchQuery: '', filterType: 'all', statusNote: null }`
  - `map`: `{ layers: { boss: true, charm: true, skill: true }, activeRegionId: 'greenpath', activePinId: 'hornet-protector', zoom: 1, pendingCenter: false }`

#### Cross-View Navigation Actions
- `planFight(bossId)` → Sets `tactician.bossId`, clears tactician search, syncs map pin silently, switches to `tactician`.
- `equipOnBench(charmId)` → Attempts `BenchEngine.applyToggle` (if not already equipped), persists, switches to `bench`, shows toast.
- `loadBuildOnBench(charmIds, stageBudget, bossName, stageLabel)` → Clamps `notchCap` (`3..11`), equips valid charms, sets `statusNote`, persists, switches to `bench`.
- `locateOnMap(entityId)` → Enables the entity's map layer, selects its pin and region, sets `pendingCenter = true`, switches to `map`.
- `viewLore(entityId, kind)` → Resets archive search/area, sets `category` and `showAll = true`, selects `entityId` with `pendingFocus = true`, switches to `archive`.

---

## 5. UI, Design System & Responsiveness

### 5.1 Design Tokens (`css/tokens.css`)
Shellbound uses a dark **Hallownest Obsidian & Soul** aesthetic (`color-scheme: dark`):

| Category | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| **Surfaces** | `--bg-abyss` / `--bg-slate` / `--bg-panel` / `--bg-elevated` / `--bg-hover` | `#07090d` / `#0e121a` / `#141a24` / `#19212e` / `#1e2838` | Layered obsidian surfaces & hover states |
| **Text** | `--text-bone` / `--text-muted` / `--text-dim` | `#e8e6e1` / `#a6a39a` / `#737068` | Primary bone white, secondary & metadata text |
| **Soul Accent** | `--accent-soul` / `--accent-soul-bright` | `#88d4f7` / `#b8e8ff` | Active tabs, filled notches, charm pins, focus ring |
| **Amber Accent** | `--accent-amber` / `--accent-amber-soft` / `--accent-amber-line` | `#e88b3a` / `rgba(232,139,58,0.18)` / `rgba(232,139,58,0.5)` | Boss pins, High/Extreme threat, Overcharmed 2× warnings |
| **Hairlines** | `--border-hairline` / `--border-strong` / `--border-neutral` | `rgba(136,212,247,0.16)` / `rgba(136,212,247,0.34)` / `rgba(232,230,225,0.11)` | Subtle structural borders & card separators |
| **Radii** | `--radius-sm` / `--radius-md` / `--radius-lg` | `4px` / `6px` / `8px` | Consistent crisp corners |
| **Typography** | `--font-display` / `--font-body` / `--font-mono` | `'Cinzel', 'Palatino Linotype', ...` / System UI sans / System monospace | Headings, prose, and tabular numeric stats (`.font-mono-num`) |
| **Layout** | `--nav-height` / `--max-width` / `--transition-fast` | `62px` / `1280px` / `150ms cubic-bezier(0.22, 1, 0.36, 1)` | Header height, content max width, micro-transitions |

### 5.2 Custom Dark Controls & Artwork Resilience
- **`HKApp.CustomSelect`:** Replaces native OS `<select>` popups in the Archive area filter, Bench charm-type filter, and Map region directory with an accessible ARIA `combobox`/`listbox` dropdown styled in dark obsidian with keyboard `Escape` and outside-click dismissal.
- **Form & Scrollbar Polish:** Native `<input type="number">` spinners are hidden (`appearance: textfield`), custom 7px dark scrollbars are styled globally, and `:focus-visible` renders a `2px solid var(--accent-soul)` ring.
- **Local-First Artwork (`HKApp.renderArt`):** Renders local WebP images with `loading="lazy"` inside `.entity-art` halo frames; inline category-colored SVGs (`boss` amber, `charm` soul, `skill` bone) remain `hidden` unless `onerror` fires.

### 5.3 Sticky Navbar & Companion Worlds Dropdown
- `.site-header` is `position: sticky; top: 0; z-index: 1000` with `backdrop-filter: blur(10px)`.
- Desktop (`>= 768px`) displays the segmented `.nav-segmented` tablist (4 modes) alongside the editorial `.worlds-trigger` (`Hallownest` with a hairline left divider and rotating chevron) opening `#worlds-menu` (`288px` wide, populated from `APP_DATA.otherWorlds`).
- Mobile (`< 768px`) hides `.nav-desktop-wrap`, shows `#mobile-active-pill` + `#hamburger-btn` (`44×44px` touch target), and toggles `#mobile-drawer` containing both the 4 mode buttons and the Companion Worlds links.

### 5.4 Responsive & Landscape Layout Rules (`css/layout.css`)
Every split grid child sets `min-width: 0; max-width: 100%` to prevent horizontal overflow:

| Breakpoint | Navigation | Archive | Tactician | Bench | Map |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop (`>= 1024px`)** | Segmented tabs + Worlds menu | `7fr / 5fr` (2-col list + sticky detail) | `250–320px / 1fr` | `1.35fr / 0.85fr` | `1fr / 250–320px` |
| **Tablet (`768px–1023px`)** | Compact tabs, `.brand-sub` hidden | Single column (detail ordered first) | `220–260px / 1fr` | Single column | Single column |
| **Mobile Portrait (`< 768px`)** | Active pill + Hamburger drawer | Single column (1-col list, detail first) | Single column | Single column | Single column (map `min-width: 740px * zoom` scrollable) |
| **Mobile Landscape (`max-height: 500px`, `landscape`)** | Compact `48px` header, `.brand-sub` hidden | `1.1fr / 0.9fr` (sticky detail at `58px`) | `34% / 66%` | `58% / 42%` | `62% / 38%` |

---

## 6. Maintenance & Deployment Guide

### Updating Data Safely
Because all views, engines, and map pins cross-reference entries by slug `id`, keep IDs synchronized across files when adding or editing content:

1. **Adding a Boss, Charm, or Skill (`data/hk-bundle.js`):**
   - Add the object to `HK_DATA.bosses`, `HK_DATA.charms`, or `HK_DATA.skills` matching the exact schema in Section 3.1.
   - Ensure `areaId` matches an existing entry in `HK_DATA.areas` (and `APP_DATA.mapRegions`).
   - Place its WebP artwork in `./assets/bosses/<id>.webp`, `./assets/charms/<id>.webp`, or `./assets/skills/<id>.webp` and set `image` accordingly.
   - Update `HK_DATA.meta.counts` to keep metadata accurate.
2. **Adding Curated Boss Tactics or Synergies (`data/app-data.js`):**
   - For a curated boss guide, add an entry under `BOSS_GUIDES['<boss-id>']` and verify every charm ID in `stageLoadouts.{early,mid,late}` exists in `HK_DATA.charms` and fits within the stage's `notchBudget` (`4`, `8`, or `11`).
   - For a new charm synergy or warning, append to `SYNERGIES` with `type: 'positive'` or `'warning'` and valid charm IDs in `charms`.
   - For exact map placement, add `'<entity-id>': [xPercent, yPercent]` to `EXACT_PIN_COORDS` (otherwise `generateMapPins` automatically places it inside its `regionId` bounding box).
3. **Updating Companion Worlds (`data/app-data.js`):**
   - Edit `OTHER_WORLDS` to add, reorder, or toggle `live` status on sister companions; both the desktop dropdown and mobile drawer render from this single array.

### Verification Before Deploying
- Open `index.html` directly via `file://` and via a local HTTP server to verify zero console errors, intact relative `./assets/` loading, and working `localStorage` persistence.
- Check all four views across desktop, mobile portrait, and short landscape viewports.

### Deploying to GitHub Pages
Shellbound requires no build pipeline:
1. Push the repository root (`index.html`, `favicon.svg`, `css/`, `data/`, `js/`, `assets/`) to your GitHub repository (e.g., `main` branch).
2. In GitHub **Settings → Pages**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. Because all script, stylesheet, and asset URLs use relative `./` paths, the app works seamlessly under a project subpath such as `https://jimadw.github.io/Shellbound/`.
