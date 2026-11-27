---
name: Arabisa
description: Warm paper, deep ink, one saffron mark — a calm study companion for Madinah Book 1.
colors:
  paper: "#f8f3ea"
  paper-raised: "#ffffff"
  paper-sunk: "#efe8dc"
  line: "#e3dcce"
  ink: "#23272a"
  ink-soft: "#23272a"
  ink-faint: "#23272a"
  latin: "#46616f"
  accent: "#d2691e"
  accent-ink: "#9a460c"
  accent-wash: "#faeee4"
  good: "#1f5c6e"
  good-wash: "#e2eff2"
  again: "#a8381b"
  again-wash: "#fbeee9"
  shadow-ink: "rgba(35, 39, 42, 0.08)"
  dark-paper: "oklch(19% 0.02 260)"
  dark-paper-raised: "oklch(24% 0.024 260)"
  dark-paper-sunk: "oklch(16% 0.018 260)"
  dark-line: "oklch(32% 0.025 260)"
  dark-ink: "oklch(94% 0.015 85)"
  dark-ink-soft: "oklch(80% 0.02 85)"
  dark-ink-faint: "oklch(66% 0.02 85)"
  dark-latin: "oklch(78% 0.06 200)"
  dark-accent: "oklch(74% 0.14 60)"
  dark-accent-ink: "oklch(80% 0.12 65)"
  dark-accent-wash: "oklch(30% 0.05 60)"
  dark-good: "oklch(76% 0.11 170)"
  dark-good-wash: "oklch(28% 0.04 170)"
  dark-again: "oklch(74% 0.13 30)"
  dark-again-wash: "oklch(29% 0.05 30)"
  dark-shadow-ink: "oklch(5% 0.02 260 / 0.5)"
typography:
  display-arabic:
    fontFamily: "'Noto Sans Arabic Variable', 'Noto Sans Arabic', sans-serif"
    fontSize: "3rem – 4.5rem (text-5xl to md:text-7xl)"
    fontWeight: 700
    lineHeight: 1.7
  arabic-body:
    fontFamily: "'Noto Sans Arabic Variable', 'Noto Sans Arabic', sans-serif"
    fontSize: "1.5rem – 2.25rem (text-2xl to text-4xl)"
    fontWeight: 500
    lineHeight: 1.7
  headline:
    fontFamily: "'Figtree Variable', 'Noto Sans Arabic Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem – 1.5rem (text-lg to sm:text-2xl)"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Figtree Variable', 'Noto Sans Arabic Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem (text-base)"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "'Figtree Variable', 'Noto Sans Arabic Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem (text-sm)"
    fontWeight: 400
    lineHeight: 1.625
  transliteration:
    fontFamily: "'Figtree Variable', 'Noto Sans Arabic Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem – 1.125rem (text-xs to sm:text-lg)"
    fontStyle: "italic"
    color: "var(--latin)"
  label:
    fontFamily: "'Figtree Variable', 'Noto Sans Arabic Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem (text-xs)"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "0.025em"
  nav-label:
    fontFamily: "'Figtree Variable', 'Noto Sans Arabic Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px (text-[11px])"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  md: "0.25rem (4px)"
  lg: "0.375rem (6px)"
  xl: "0.5rem (8px)"
  2xl: "0.625rem (10px)"
  3xl: "0.75rem (12px)"
  full: "9999px"
---

# Arabisa Design & Style Guide

> **Creative North Star: "The Study Manuscript"**
> Arabisa feels like a well-kept study notebook lying open next to *Madinah Arabic Book 1*. It pairs warm manuscript paper, high-contrast charcoal/indigo ink, a slate-blue scholarly Latin transliteration ink, and a single saffron mark where the learner's attention belongs.

This document is the authoritative UI/UX and code-level style guideline for developing new screens, components, and features in Arabisa. Every CSS token and Tailwind utility documented below maps directly to [`src/routes/layout.css`](src/routes/layout.css).

---

## 1. Core Design Principles

1. **Arabic Script is the Hero:** Every screen exists to make vowelled Arabic script (*harakat*) effortless to read on a phone screen. Surrounding chrome (headers, navigation, metadata, buttons) stays quiet, compact, and unhurried.
2. **Tonal Hierarchy Over Borders:** Hierarchy comes from tonal layering rather than heavy borders or hard drop shadows:
   - **Ground (`bg-paper`):** Warm manuscript background.
   - **Sheet (`bg-paper-raised` + `shadow-card`):** Lifted white/night cards sitting above the paper.
   - **Well (`bg-paper-sunk`):** Recessed surfaces pressed into the paper (arabic callout boxes, progress tracks, icon buttons, inactive pills).
3. **The One Mark Rule (Saffron):** Saffron (`accent`) is a mark, not a surface. Use it for the `بِسَ` emblem, active navigation indicator, "Baru" / "Lanjutkan belajar" badges, focus outlines, and in-progress bars. **Never** fill large buttons, banners, or full cards with saffron.
4. **The Ink Leads Rule:** The primary call-to-action on any screen is always solid ink (`bg-ink text-paper`), never a saffron fill. Saffron indicates *state*; ink drives *action*.
5. **The Learning-State Rule:** Semantic colors `good` (teal/mint) and `again` (terracotta/brick) mean **only** two things: *correct / mastered / completed* and *wrong / repeat (Leitner reset)*. Never repurpose them for general categories or decoration.
6. **High-Contrast Legibility in Light Mode, Restful Parchment in Dark Mode:**
   - In **Light Mode**, `--ink`, `--ink-soft`, and `--ink-faint` intentionally share the same deep charcoal value (`#23272a`) to maximize reading contrast on warm paper. Hierarchy in light mode is achieved through font size, weight, uppercase tracking, or subtle opacity (`opacity-75`) rather than washed-out gray text.
   - In **Dark Mode ("Dark Ink")**, the paper turns deep indigo night (`oklch(19% 0.02 260)`) and ink splits into three warm parchment tones (`94%`, `80%`, `66%` lightness) for comfortable study after Isya.

### Liveliness Dials (`antislop` Part 3)

| Dial | Value | Rationale |
| :--- | :--- | :--- |
| **ENERGY** | **1 (Calm)** | A self-study companion for *Madinah Book 1* must stay quiet, book-like, and unhurried so vowelled Arabic script (*harakat*) owns the learner's focus. |
| **RHYTHM** | **2 (Balanced)** | Consistent single-column study rhythm broken deliberately by 3-column stat summaries, recessed Arabic callout wells (`bg-paper-sunk`), and the full-viewport immersive flashcard session (`/deck/[id]`). |
| **MOTION** | **2 (Purposeful Transitions)** | Tactile `:active` press-scales (`0.94..0.99`), `--ease-out-expo` progress bar fills, and a 3D Y-axis flashcard flip (`650ms`) with a `prefers-reduced-motion` cross-fade fallback. No endless decorative loops. |

### Key Design Decisions Ledger (`R-31`)

- **Why this color palette?** Warm manuscript paper (`#f8f3ea`) and deep charcoal/indigo ink (`#23272a`) reduce eye strain during reading, while a single saffron mark (`#d2691e` / `#9a460c`) directs attention to active study state without competing with teal (`#1f5c6e` mastered) or terracotta (`#a8381b` repeat).
- **Why this layout?** A single centered `36rem` (`max-w-xl`) column keeps eye movement between right-to-left Arabic script and left-to-right Indonesian translations short across phone, tablet, and desktop screens.
- **Why this typography?** `Noto Sans Arabic Variable` at `1.5rem–4.5rem` with `line-height: 1.7` prevents *harakat* diacritics from clipping, while `Figtree Variable` provides an unobtrusive geometric-humanist sans for Indonesian explanations and italic slate-blue (`#46616f`) Latin transliterations.
- **Why this spacing?** Compact `10px–14px` card gaps and `20px–32px` section spacing keep chrome dense so Arabic words and sentences get generous breathing room inside cards and wells.
- **Why use cards and wells?** Tonal layering (`bg-paper-raised` cards over `bg-paper` ground, with `bg-paper-sunk` recessed wells for Arabic highlights and plural strips) separates grammar rules, dialogue turns, and vocabulary items without heavy borders.
- **Why use these icons?** The custom calligraphic `بِسَ` (`StarMark.svelte`) anchors brand identity, while functional icons (`Volume2` for audio, `Bookmark` for saved vocabulary, `BookOpen` for lessons, `Layers` for flashcards, `ClipboardCheck` for quizzes) label real interactive actions.

---

## 2. Color System & Tokens

All colors are defined as CSS variables in [`src/routes/layout.css`](src/routes/layout.css) and exposed to Tailwind v4 via `@theme inline`. **Always use semantic Tailwind classes** (e.g., `bg-paper-raised`, `text-ink`, `text-latin`); never hard-code hex or OKLCH values in Svelte components.

### Surface & Neutral Tokens

| Tailwind Utility (`bg-*` / `text-*` / `border-*`) | CSS Variable | Light Mode (`data-theme="light"`) | Dark Mode (`data-theme="dark"`) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `paper` | `--paper` | `#f8f3ea` (Warm Manuscript) | `oklch(19% 0.02 260)` (Deep Indigo Night) | Page background (`<html>`), secondary button fill inside raised cards |
| `paper-raised` | `--paper-raised` | `#ffffff` (Crisp Sheet) | `oklch(24% 0.024 260)` (Lifted Night Sheet) | Cards, flashcards, quiz options, search inputs, dropdowns, bottom nav |
| `paper-sunk` | `--paper-sunk` | `#efe8dc` (Recessed Well) | `oklch(16% 0.018 260)` (Recessed Night Well) | Arabic highlight boxes, progress tracks, icon buttons, inactive filter pills, card hover (`hover:bg-paper-sunk/60`) |
| `line` | `--line` | `#e3dcce` | `oklch(32% 0.025 260)` | Hairline borders (`border-line`), list dividers (`divide-line`), input strokes |
| `ink` | `--ink` | `#23272a` | `oklch(94% 0.015 85)` | Primary text, Arabic script, primary CTA button fill (`bg-ink text-paper`) |
| `ink-soft` | `--ink-soft` | `#23272a` | `oklch(80% 0.02 85)` | Secondary text, section headers, explanations, inactive nav items |
| `ink-faint` | `--ink-faint` | `#23272a` | `oklch(66% 0.02 85)` | Captions, counters, chevrons, placeholders, hints ("Ketuk untuk membuka") |

### Accent, Transliteration & Learning-State Tokens

| Tailwind Utility | CSS Variable | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `latin` | `--latin` | `#46616f` (Slate Blue) | `oklch(78% 0.06 200)` | **Exclusively** for Latin transliteration text (`text-latin italic`) so reading aids stand apart from Indonesian translations and Arabic script |
| `accent` | `--accent` | `#d2691e` (Saffron) | `oklch(74% 0.14 60)` | `StarMark` brand icon, focus ring, "learning" progress bar fill |
| `accent-ink` | `--accent-ink` | `#9a460c` (Deep Saffron Ink) | `oklch(80% 0.12 65)` | Text/icons on `bg-accent-wash`, active bottom-nav label/icon, inline links, active topic numbers, Arabic celebration headings (`مُمْتَازٌ`, `أَحْسَنْتَ`) |
| `accent-wash` | `--accent-wash` | `#faeee4` | `oklch(30% 0.05 60)` | Tinted backdrop for active nav pill, "Baru" / status badges, active streak pill, flashcard icon tiles, `::selection` |
| `good` | `--good` | `#1f5c6e` (Deep Teal) | `oklch(76% 0.11 170)` | Mastered word count, completed lesson checkmarks, correct quiz border/text, "Sudah hafal" button text, mastered progress bar |
| `good-wash` | `--good-wash` | `#e2eff2` | `oklch(28% 0.04 170)` | Background for correct quiz options, "Sudah hafal" button, completed lesson badges (`Selesai`), practice icon tiles |
| `again` | `--again` | `#a8381b` (Terracotta) | `oklch(74% 0.13 30)` | Wrong quiz option border/text, "Ulangi" flashcard button text, destructive reset hover (`hover:text-again`) |
| `again-wash` | `--again-wash` | `#fbeee9` | `oklch(29% 0.05 30)` | Background for wrong quiz options and "Ulangi" flashcard button |

> **The Paired Theme Rule:** When adding any new color variable to [`src/routes/layout.css`](src/routes/layout.css), you **must** define it in `:root, :root[data-theme='light']`, `:root[data-theme='dark']`, and expose it in `@theme inline`. Also keep `<meta name="theme-color">` and Capacitor `SystemBars` in sync in [`src/routes/+layout.svelte`](src/routes/+layout.svelte) (`#f8f3ea` light / `#161b26` dark).

---

## 3. Typography & Arabic Script Rules

### Font Stacks
- **UI & Indonesian (`--font-sans`):** `'Figtree Variable', 'Noto Sans Arabic Variable', 'Noto Sans Arabic', ui-sans-serif, system-ui, sans-serif`
- **Arabic Script (`--font-arabic`):** `'Noto Sans Arabic Variable', 'Noto Sans Arabic', sans-serif`

### Typographic Scale

| Role | Tailwind Classes | Details |
| :--- | :--- | :--- |
| **Display Arabic** (Flashcard Front) | `lang="ar" dir="rtl" class="text-5xl sm:text-6xl md:text-7xl font-bold text-ink"` | Largest element in the app (`line-height: 1.7` automatic via `[lang='ar']`). |
| **Celebration Arabic** (Quiz/Deck Finish) | `lang="ar" dir="rtl" class="text-5xl sm:text-6xl font-bold text-accent-ink"` | Used for celebratory words like `مُمْتَازٌ` and `أَحْسَنْتَ`. |
| **Concept Highlight Arabic** | `lang="ar" dir="rtl" class="text-4xl font-medium text-ink"` | Core grammar concept banner inside a `bg-paper-sunk` well. |
| **Arabic Sentence / Vocab Item** | `lang="ar" dir="rtl" class="text-2xl sm:text-3xl font-medium text-ink"` | Dialogue lines, grammar examples, quiz prompts (`text-3xl`), and vocab list Arabic (`text-3xl`). |
| **Page / Hero Title (`h1`)** | `text-lg sm:text-xl font-semibold tracking-tight text-ink` (or `text-xl sm:text-2xl` on Home hero) | Always uses `text-wrap: balance` (applied globally to `h1, h2, h3`). |
| **Section Heading (`h2`)** | `text-xs sm:text-sm font-semibold tracking-wide text-ink-soft uppercase` | Sits 10–14px (`mb-2.5` or `mb-3.5`) above cards or lists. |
| **Card Title (`h3`)** | `text-base font-semibold text-ink` | Lesson titles, grammar note titles, deck titles. |
| **Body Prose** | `text-sm leading-relaxed text-ink` (or `text-ink-soft`) | Explanations, summaries, FAQ answers. |
| **Latin Transliteration** | `text-xs sm:text-sm text-latin italic` (up to `text-base sm:text-lg` on Flashcards) | Always italic, always colored `text-latin`. |
| **Badges & Meta Pills** | `text-xs font-semibold` or `text-[10px] font-semibold` | Compact metadata tags and category badges. |
| **Bottom Nav Label** | `text-[11px] font-semibold` | Compact 5-column navigation labels. |

### Mandatory Typography Rules

1. **The Harakat Room Rule:** Every element rendering Arabic text **must** include `lang="ar" dir="rtl"`. In `layout.css`, `[lang='ar']` automatically enforces `font-family: var(--font-arabic)` and `line-height: 1.7` so vowel marks (*harakat*, *shaddah*, *tanwin*) never clip. Never override Arabic line-height with `leading-tight` or `leading-none`, and never render Arabic smaller than `text-base` (`1rem`).
2. **The Three-Tier Language Triad:** Whenever Arabic, Indonesian, and transliteration appear together:
   - **Arabic** is largest (`text-2xl` to `text-4xl`, `text-ink`).
   - **Indonesian meaning** is medium (`text-sm` or `text-base`, `font-medium` or `font-semibold`, `text-ink`).
   - **Latin transliteration** is smallest (`text-xs`, `italic`, `text-latin`).
3. **The Tabular Count Rule:** Every dynamic number—streaks, lesson numbers, scores, pagination counts, `"Soal 3 dari 10"`, `"12/20 kata dihafal"`—must include the `tabular-nums` class to prevent layout jitter.

---

## 4. Layout, Grid & Viewport Architecture

### Standard Page Shell
All standard scrollable pages share the exact same single-column portrait container (`max-w-xl` / `36rem`):

```svelte
<div class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-28 sm:pb-24 sm:px-5">
	<!-- Page Header, Sections, Footer -->
</div>
```

- **Why `max-w-xl` (`36rem`)?** Even on tablets or desktop browsers, the layout remains a single centered study column so line lengths stay comfortable and eye movement between right-to-left Arabic and left-to-right Indonesian stays short.
- **Why `pb-28 sm:pb-24`?** Clears the fixed `BottomNav` (`z-30`) with generous breathing room.
- **Safe-Area Insets:** `<body>` automatically applies `--safe-area-inset-*` (populated by Capacitor on Android, falling back to CSS `env(safe-area-inset-*)`).

### Full-Viewport Immersive Shell (Flashcard Study Session)
During an active flashcard session ([`src/routes/deck/[id]/+page.svelte`](src/routes/deck/[id]/+page.svelte)), `BottomNav` hides automatically (`pathname.startsWith('/deck/')`) and the screen locks to a non-scrolling viewport:

```svelte
<div class="fixed inset-0 z-10 flex justify-center overflow-hidden bg-paper">
	<div class="flex h-full w-full max-w-xl flex-col justify-between px-4 pt-[max(0.75rem,var(--safe-area-inset-top,env(safe-area-inset-top,0px)))] pb-[max(1rem,var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))] sm:px-5 sm:pt-5 sm:pb-8">
		<!-- Header, Progress Bar, Flashcard Scene, Grading Buttons -->
	</div>
</div>
```

### Vertical Rhythm & Grids
- **Between major page sections:** `mt-5` to `mt-8` (`20px–32px`).
- **Between section heading and content:** `mb-2.5` or `mb-3.5` (`10px–14px`).
- **Card lists:** `space-y-3` (`12px`) or `space-y-3.5` (`14px`).
- **Grid gaps:** `gap-2.5` (`10px`) or `gap-3` (`12px`).
  - **Stat summary grid:** `grid-cols-3 gap-2.5`
  - **Quick-link tiles / Flashcard grading bar:** `grid-cols-2 gap-2.5` (or `gap-3`)
  - **Vocabulary cards in lesson view:** `grid-cols-1 gap-2.5 sm:grid-cols-2`

---

## 5. Shapes, Radius Scale & Elevation

### Tighter Custom Radius Scale
Tailwind's default border radii are overridden in `@theme inline` to be deliberately modest and book-like (`4px` to `12px`):

| Tailwind Class | Value | Usage |
| :--- | :--- | :--- |
| `rounded-md` | `0.25rem` (`4px`) | Small inline badges (`Baru`, `Tanya`, `Jawab`, `Selesai`), active nav icon pill (`h-7 w-11`) |
| `rounded-lg` | `0.375rem` (`6px`) | Lesson number squares (`size-9`), pagination buttons, segmented control buttons, small toggle buttons |
| `rounded-xl` | `0.5rem` (`8px`) | Primary & secondary buttons (`h-12`), icon buttons (`size-11`), search inputs (`h-11`), quiz options (`min-h-14`), inner `bg-paper-sunk` wells |
| `rounded-2xl` | `0.625rem` (`10px`) | All standard cards, list containers, stat cards, and FAQ accordions |
| `rounded-3xl` | `0.75rem` (`12px`) | **Exclusively** for the 3D `Flashcard` faces |
| `rounded-full` | `9999px` | **Exclusively** for progress bar tracks (`h-1.5` / `h-2`), status dots (`size-2`), and completion checkmark badges (`size-4`) |

> **Nested Radius Rule:** Inner elements placed inside a `rounded-2xl` (`10px`) card must step down to `rounded-xl` (`8px`) or `rounded-lg` (`6px`). Never use `rounded-full` on buttons or filter chips.

### Elevation & Shadows (The Two Heights Rule)
There are only two shadow tokens in the entire app, both tinted by `--shadow-ink`:

1. **`shadow-card`** (`0 1px 2px var(--shadow-ink), 0 12px 32px -12px var(--shadow-ink)`):
   - Used on resting `bg-paper-raised` cards, link tiles, quiz options, and flashcards.
   - Standard cards do **not** have a border (`border-line` is omitted on resting cards; tonal contrast + `shadow-card` defines the edge).
2. **`shadow-lift`** (`0 2px 4px var(--shadow-ink), 0 24px 48px -16px var(--shadow-ink)`):
   - Reserved for floating overlays (e.g., the topic selector listbox in `/latihan`) and the `Flashcard` hover state.

> **When to use `border border-line`:** Use hairline borders only on interactive form controls (search inputs, dropdown triggers), secondary buttons placed inside a raised card (`border border-line bg-paper`), unselected filter pills on `bg-paper`, and internal card dividers (`border-t border-line`, `divide-y divide-line`).

---

## 6. Component Blueprints

### 6.1 Page Headers
- **Home Header:** Left side has `<StarMark class="text-accent" />` + `Arabisa` (`text-lg font-semibold tracking-tight`). Right side has the `h-11` Streak Pill (`bg-accent-wash text-accent-ink` if studied today, else `bg-paper-sunk text-ink-soft`) and the `size-11 rounded-xl bg-paper-sunk` Theme Switcher button.
- **Subpage Header:**
  ```svelte
  <header class="flex items-center gap-3">
  	<a
  		href={resolve('/')}
  		class="-ml-2 grid size-11 shrink-0 place-items-center rounded-xl text-ink-soft transition-colors hover:bg-paper-sunk hover:text-ink"
  		aria-label="Kembali ke beranda"
  	>
  		<ArrowLeft size={22} />
  	</a>
  	<div class="min-w-0 flex-1">
  		<h1 class="truncate text-lg leading-tight font-semibold text-ink">Judul Halaman</h1>
  		<p class="text-xs text-ink-faint tabular-nums">Subjudul atau ringkasan jumlah</p>
  	</div>
  </header>
  ```

### 6.2 Buttons & Touch Targets
All interactive controls respect a minimum touch target of `36px–48px` (`size-11` / `44px` for icon buttons, `h-12` / `48px` for primary action buttons) and scale gently on `:active`:

- **Primary Action Button (`bg-ink text-paper`):**
  ```svelte
  <button class="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 text-sm font-semibold text-paper transition-all hover:bg-ink/90 active:scale-[0.98]">
  	...
  </button>
  ```
- **Secondary Action Button (inside a `bg-paper-raised` card):**
  ```svelte
  <a class="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-paper px-4 text-sm font-medium text-ink transition-all hover:bg-paper-sunk active:scale-[0.98]">
  	...
  </a>
  ```
- **Flashcard Grading Buttons (`Ulangi` & `Sudah hafal`):**
  - **Ulangi (Reset to Box 0):** `rounded-xl bg-again-wash font-semibold text-again active:scale-[0.97]` with `<X size={20} strokeWidth={2.5} />`.
  - **Sudah hafal (Advance Box):** `rounded-xl bg-good-wash font-semibold text-good active:scale-[0.97]` with `<Check size={20} strokeWidth={2.5} />`.
- **Press-Scale Convention:**
  - Small icon/pagination buttons: `active:scale-[0.92]` to `active:scale-[0.96]`
  - Standard buttons & filter pills: `active:scale-[0.97]` to `active:scale-[0.98]`
  - Full-width list cards & quiz options: `active:scale-[0.99]`

### 6.3 Cards, Wells & Lists
- **Hero / Section Card:** `rounded-2xl bg-paper-raised p-5 shadow-card sm:p-6`.
- **Recessed Arabic Callout Well (inside a card):** `rounded-xl bg-paper-sunk px-5 py-3.5 text-center` (or `bg-paper-sunk/75` for stacked example lists with `divide-y divide-line/60`).
- **Interactive Lesson Card:**
  - Container: `group flex items-start gap-3.5 rounded-2xl bg-paper-raised p-4 shadow-card transition-all hover:bg-paper-sunk/60 active:scale-[0.99]`.
  - Active/Next Lesson Highlight: add `ring-1 ring-accent/35`.
  - Number Badge (`size-9 rounded-lg`):
    - Completed: `bg-good-wash text-good` + top-right floating badge (`-top-1 -right-1 grid size-4 place-items-center rounded-full bg-good text-paper ring-2 ring-paper-raised`).
    - Next Up / Active: `bg-accent-wash text-accent-ink font-extrabold ring-1 ring-accent/40`.
    - Upcoming: `bg-paper-sunk text-ink-soft` (or `bg-accent-wash text-accent-ink` on Home).
  - Trailing Chevron: `<ChevronRight size={20} class="shrink-0 text-ink-faint transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />`.

### 6.4 Search Input & Filter Pills
- **Search Bar:**
  - Height `h-11` (`44px`), `rounded-xl border border-line bg-paper-raised pr-11 pl-10 text-sm text-ink`.
  - Leading `<Search size={18} />` at `left-3.5`.
  - Trailing clear button (`size-11 rounded-lg`) rendered conditionally when `query` is non-empty.
  - Focus state: `focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none`.
- **Filter Tabs / Status Pills:**
  - Selected: `bg-ink text-paper`.
  - Unselected: `bg-paper-sunk text-ink-soft hover:text-ink` (or `bg-paper-raised border border-line text-ink-soft` when sitting directly on `bg-paper`).

### 6.5 Multiple-Choice Quiz Options (`/latihan`)
Quiz option rows are at least `56px` tall (`min-h-14`), `rounded-xl px-4 py-3`, and transition through four clear states:
1. **Unanswered:** `bg-paper-raised text-ink shadow-card hover:bg-paper-sunk/70`
2. **Answered — Correct Option:** `bg-good-wash font-semibold text-good ring-2 ring-good` + `<Check size={20} strokeWidth={2.5} class="shrink-0 text-good" />`
3. **Answered — Selected Wrong Option:** `bg-again-wash font-semibold text-again ring-2 ring-again` + `<X size={20} strokeWidth={2.5} class="shrink-0 text-again" />`
4. **Answered — Unselected Distractors:** `bg-paper-raised/60 text-ink-faint opacity-70`
- **Explanation Box:** Appears below the options after answering in a `rounded-2xl bg-paper-sunk p-4 text-sm text-ink-soft` well.

### 6.6 Signature 3D Flashcard (`Flashcard.svelte`)
- **Dimensions:** `max-h-[min(26rem,58dvh)] min-h-[11rem] sm:min-h-[13rem] w-full`, `rounded-3xl bg-paper-raised p-6 sm:p-8 shadow-card`.
- **Front Face:** Top-left `"Baru"` badge (`bg-accent-wash text-accent-ink`) for unstudied cards; centered Display Arabic (`text-5xl sm:text-6xl md:text-7xl font-bold`) or Indonesian meaning; bottom hint `"Ketuk untuk membuka"` (`text-xs sm:text-sm text-ink-faint`).
- **Back Face:** Primary answer on top, italic transliteration in `text-latin` below, a `w-12 border-t border-line` divider rule, and the prompt repeated at secondary scale below the rule.

### 6.7 Progress Bars (`DeckProgress.svelte` & Quiz/Course Progress)
- **Track:** `h-1.5` (or `h-2` on `/materi`) `w-full overflow-hidden rounded-full bg-paper-sunk`.
- **Dual-Segment Leitner Bar (`DeckProgress`):** First segment `bg-good` (mastered), second segment `bg-accent` (learning), animated with `transition-[width] duration-700 ease-out-expo`.
- **Single-Segment Session Bar:** `bg-accent` (in-session progress on `/deck/[id]` and `/latihan`) or `bg-good` (overall course completion on `/materi`).

### 6.8 Bottom Navigation (`BottomNav.svelte`)
- Fixed bar (`fixed right-0 bottom-0 left-0 z-30 border-t border-line bg-paper-raised`) with a centered `max-w-xl grid-cols-5` container and safe-area bottom padding.
- Each tab displays an `18px` Lucide icon inside an `h-7 w-11 rounded-md` pill above an `11px` semibold label.
- **Active tab:** Icon pill gets `bg-accent-wash text-accent`, icon stroke thickens from `2` to `2.4`, label turns `text-accent`, and `aria-current="page"` is applied.
- Automatically hidden on `/deck/*` routes so flashcard sessions remain distraction-free.

---

## 7. Motion, Iconography & Accessibility

### Motion & Easing
- **Signature Easing:** `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` (Tailwind utility `ease-out-expo`).
- **Durations:**
  - Micro-interactions (color, chevron nudge, accordion arrow): `200ms–300ms`.
  - Card entrance (`card-in` keyframe in `/deck/[id]`): `450ms var(--ease-out-expo)`.
  - Progress bar fills: `500ms–700ms ease-out-expo`.
  - 3D Flashcard Y-axis flip: `650ms var(--ease-out-expo)` with `perspective: 1400px`.
- **Reduced Motion Mandate:** Every 3D or spatial animation **must** wrap in `@media (prefers-reduced-motion: no-preference)` and provide an instant or cross-fade (`opacity 220ms ease-out`) fallback for users who prefer reduced motion.

### Iconography
- Library: `@lucide/svelte` imported individually per icon (e.g., `import BookOpen from '@lucide/svelte/icons/book-open'`).
- Standard sizes:
  - `12px–14px`: Inline badge icons (`Check`, `BookOpen`, `Layers`).
  - `16px–18px`: Buttons, section header icons, bottom nav icons, input icons.
  - `20px–22px`: Trailing list chevrons (`ChevronRight`), back arrows (`ArrowLeft`), grading icons (`Check`, `X`).
- Custom Brand Emblem: [`StarMark.svelte`](src/lib/components/StarMark.svelte) renders the calligraphic `بِسَ` SVG mark in `currentColor` (always paired with `text-accent`).

### Accessibility & Indonesian Copy Guidelines
- **Focus Ring:** Global `:focus-visible` uses a `2px solid var(--accent)` outline with `3px` offset and `6px` border-radius. Only suppress it (`focus:outline-none`) on inputs that explicitly replace it with `focus:border-accent focus:ring-1 focus:ring-accent`.
- **ARIA Semantics:**
  - Progress bars must include `role="progressbar"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and descriptive Indonesian `aria-valuetext`.
  - Flashcards and completion screens use `aria-live="polite"` so screen readers announce revealed answers and session summaries.
  - Toggle buttons (`Sembunyikan cara baca`, status filters, flashcard flip) must set `aria-pressed` or `role="radio" aria-checked`.
- **Tone of Voice:** Copy is written in clear, warm, encouraging Indonesian (`Kamu`, `Mulai belajar`, `Sudah hafal`, `Ulangi`, `Bagus sekali`). Grammatical terms pair the Indonesian explanation with the authentic Arabic term (e.g., *Mudzakkar*, *Mu'annats*, *Mubtada'*, *Khabar*).

---

## 8. Developer Checklist (Do's & Don'ts)

### Do
- **Do** use semantic theme tokens (`bg-paper`, `bg-paper-raised`, `bg-paper-sunk`, `text-ink`, `text-ink-soft`, `text-ink-faint`, `text-latin`, `bg-accent-wash`, `text-accent-ink`, `bg-good-wash`, `text-good`, `bg-again-wash`, `text-again`, `border-line`).
- **Do** put `lang="ar" dir="rtl"` on every element containing Arabic script.
- **Do** style all Latin transliterations with `text-latin italic`.
- **Do** add `tabular-nums` to all numbers, counters, scores, and progress fractions.
- **Do** keep every page inside the `max-w-xl` (`36rem`) centered container with `pb-28 sm:pb-24`.
- **Do** include `active:scale-[0.96..0.99]` press feedback on all buttons and interactive cards.
- **Do** test every new UI change in both Light Mode and Dark Mode (`data-theme="dark"`).

### Don't
- **Don't** create saffron-filled primary buttons, banners, or full-bleed cards—primary CTAs are always `bg-ink text-paper`.
- **Don't** use `good` (teal) or `again` (terracotta) for decorative categories or non-learning states.
- **Don't** use Tailwind default gray/slate/zinc classes (`text-gray-500`, `bg-slate-100`, `shadow-md`, `shadow-lg`)—always use the warm manuscript tokens and `shadow-card` / `shadow-lift`.
- **Don't** use pill shapes (`rounded-full`) on buttons, badges, or cards, or container radii larger than `rounded-2xl` (`10px`) outside of `Flashcard.svelte` (`rounded-3xl`).
- **Don't** set Arabic font size below `1rem` (`text-base`) or tighten Arabic line-height below `1.7`.
