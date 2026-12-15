# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a minimalist portfolio/CV website built with Astro that renders content from JSON data following the [jsonresume.org schema](https://jsonresume.org/schema/). The site is designed to be both web-viewable and print-friendly for PDF generation.

## Core Architecture

- **Data-driven approach**: CV content is stored in `src/data/en.json` (English) and `src/data/es.json` (Spanish)
- **TypeScript definitions**: `src/cv.d.ts` contains comprehensive type definitions for the CV schema
- **Component structure**: Modular Astro components in `src/components/sections/` for each CV section (Hero, About, Experience, Education, Projects, Skills)
- **Layout system**: Single layout in `src/layouts/Layout.astro` handles the overall page structure
- **Icon system**: Custom Astro icon components in `src/icons/` for technologies and social platforms

## Development Commands

```bash
# Development server
pnpm dev
# or
npm run dev

# Type checking and build
pnpm build
# or  
npm run build

# Preview production build
pnpm preview
# or
npm run preview
```

## Key Files and Structure

- `src/data/en.json` / `src/data/es.json`: Main data files containing all CV content
- `src/cv.d.ts`: TypeScript interfaces matching jsonresume.org schema
- `src/components/Portfolio.astro`: The page body shared by `src/pages/index.astro` and `src/pages/es/index.astro`
- `src/components/sections/`: Individual CV sections as Astro components
- `src/components/KeyboardManager.astro`: Handles keyboard shortcuts functionality
- `src/icons/`: Technology and social media icons as Astro components

## Working with CV Data

The CV data follows the jsonresume.org schema with TypeScript definitions. Key sections include:
- `basics`: Personal information and contact details
- `work`: Professional experience
- `education`: Educational background
- `projects`: Portfolio projects with GitHub links
- `skills`: Technical skills and proficiencies

## Customization

To customize the portfolio:
1. Edit `src/data/es.json` for Spanish content or `src/data/en.json` for English
2. Add new icons in `src/icons/` following existing patterns
3. Modify section components in `src/components/sections/` to change layout
4. Update TypeScript definitions in `src/cv.d.ts` if extending the schema

## Design system

`src/layouts/Layout.astro` holds the design tokens (light, dark, increased contrast, reduced transparency), the fixed background layer and the print stylesheet. Cards use a translucent material; Liquid Glass (`.glass`) is only for the floating toolbar and the command palette. Keep every text pair at WCAG AA (4.5:1) in both color schemes.

## Playground (Boss Rush)

`src/components/sections/Playground.astro` renders a turn-based game at the bottom of the page (also reachable from the command palette). Rules live in `src/scripts/playground/battle.ts`; every number and boss pattern lives in `BATTLE` (`src/constants/playground.ts`); texts and coach tips live in `LANGUAGE_LABELS[lang].playground`; the quiz bank (45 questions per boss, each in EN and ES) lives in `src/constants/questions.ts`. Sound effects are synthesized in `src/scripts/playground/sound.ts` (Web Audio, no files); the 🔊 button turns them off and the choice is saved.

- Commit and Refactor open a 10-second quiz (`<dialog>`): a right answer multiplies the damage ×1.5, and the third right answer in a row is a critical hit ×3 (any miss, timeout or skip resets the combo; it also resets when a boss starts). Each boss asks about one topic; the first option in `questions[boss][n].a` is the right one (the UI shuffles them).
- "Write tests" blocks a whole hit but not twice in a row, and the boss recovers 20% of its current HP (rounded down). Each boss has one passive (repeat penalty, regeneration, escalation).
- Skills: after boss 1 and boss 2 the player picks 1 of `PERK.CHOICES` random skills (20 in `PerkKey`, numbers in `PERK`, emoji in `PERK_EMOJI`, texts in `playground.battle.perks`), so a run holds at most 2. A skill text reads its numbers through `PERK_VALUES` in `battle.ts`: add the value there when a text gets a new `{placeholder}`.
- On a loss the player chooses: retry that boss without any skill, or start from scratch. A retry starts with the HP and coffees the player had when the boss started, but never less than `RETRY_MIN_HP` and `RETRY_MIN_HEALS`, so a run cannot get stuck.
- Stats (runs, wins, deaths, bosses beaten, best turns, skill picks) live in one versioned JSON record in localStorage (`STORAGE_KEYS.BOSS_RUSH_STATS`, `src/scripts/playground/stats.ts`), read defensively and saved on every change; the old `bossRushBest` key is migrated once.
- The coach (`suggestion()`) recommends a move each turn and the button glows. It is the same policy as the balance simulator.
- Balance, checked by simulators: without skills, following the coach and answering everything right wins with 17 HP in 19 turns, no sequence wins with no right answers, and Memory Leak cannot be beaten without right answers even from full HP. With random skills, a player who knows half the answers wins a first try about 47% of the time (24% without skills); each skill, forced after boss 1, lands between 33% and 68%. If you change a number, re-run that kind of check so the game stays hard but winnable for a person who retries.

## Import Alias

The project uses `@/` for src directory imports, configured in `tsconfig.json`.

## Internationalization (i18n)

The portfolio supports English and Spanish languages:
- Routes: `/` (English) and `/es/` (Spanish), via Astro i18n (`astro.config.mjs`). Both pages render `src/components/Portfolio.astro`
- Language data: `src/data/en.json` and `src/data/es.json`
- Data loader: `src/i18n.ts` (`getCVData`)
- UI strings: every user-facing string lives in `LANGUAGE_LABELS` (`src/constants/languages.ts`), per language. Never hardcode a string in one language inside a component
- Language switch: `src/components/Toolbar.astro` links to the other locale and keeps the current section as `#hash` (`src/utils/sections.ts`)
- Command palette: `src/components/KeyboardManager.astro` (hotkeypad, bundled from npm)
- Profile photo: one line in `src/constants/profile.ts` (`PROFILE_PHOTO`), file served from `public/`
- All components accept `data: CV` props with proper TypeScript types

## Constants System

All magic strings are eliminated using a centralized constants system:
- `src/constants/languages.ts` - Language codes, labels, flags, and localized strings
- `src/constants/profile.ts` - Profile photo path
- `src/constants/storage.ts` - localStorage keys and values
- `src/constants/ui.ts` - Component IDs, CSS classes, section ids and section titles
- `src/constants/urls.ts` - Routes, external links, assets, meta defaults and `telHref` (E.164)
- `src/constants/index.ts` - Unified export point

**Always import from `@/constants` instead of using magic strings**

## TypeScript Standards

- **NO `any` types allowed** - Always use proper type definitions
- **NO magic strings allowed** - Always use constants from `@/constants`
- Import CV types from `@/cv` for component props
- Use `Language` type from `@/constants` for language values
- Maintain strict TypeScript configuration