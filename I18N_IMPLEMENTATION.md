# Internationalization (i18n) Implementation

## Overview

This portfolio now supports both English and Spanish languages with a complete i18n system that includes:

- Language detection and persistence
- Dynamic content switching
- Glassmorphism UI components
- URL-based language switching

## Features Implemented

### 1. Language Store (`src/stores/languageStore.ts`)

- Functional approach (no classes)
- localStorage persistence
- Language detection functions
- Type-safe with `Language = 'en' | 'es'`

### 2. Dynamic Data Loading (`src/utils/cvData.ts`)

- Centralized CV data management
- Language-based data retrieval
- TypeScript support with proper CV types

### 3. Toolbar (`src/components/Toolbar.astro`)

- Floating Liquid Glass capsule with the language link and the command palette button
- The language link is a real `<a href="/es/">` (works without JavaScript) labeled in the target language with a `lang` attribute
- On click it carries the section on screen as `#hash`, so the reader keeps their place

### 4. Route-Based Languages

- `/` is English and `/es/` is Spanish (Astro i18n routing, no `?lang=` parameter)
- `<link rel="alternate" hreflang>` tags tie both versions together

### 5. Localized UI strings

- Every UI string (aria-labels, tooltips, palette, dates such as "Present"/"Actualidad") comes from `LANGUAGE_LABELS` in `src/constants/languages.ts`

## Data Structure

- `src/data/en.json` - English CV data
- `src/data/es.json` - Spanish CV data
- Both follow jsonresume.org schema with proper TypeScript definitions

## Component Updates

All section components now accept properly typed `data: CV` props:

- Hero.astro
- About.astro
- Experience.astro
- Education.astro
- Projects.astro
- Skills.astro

## TypeScript Compliance

- No `any` types used
- Proper CV interface imports
- Type-safe language handling
- Strict TypeScript configuration maintained

## Usage

1. The URL decides the language: `/` or `/es/`
2. The toolbar link or the command palette (⌘K / Ctrl+K) switches language and keeps the current section

## Glass Styling

- Liquid Glass (`.glass`) only on the floating toolbar and the command palette
- Content cards use a translucent material with blur
- Opaque fallbacks for Reduce Transparency and Increase Contrast
