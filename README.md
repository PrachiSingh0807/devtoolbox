# DevToolbox

A production-grade developer utility suite built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Modular tool architecture with independent feature components
- JSON Formatter + Validator
- Base64 Encoder/Decoder (Unicode safe)
- Regex Tester with live text highlighting
- Color Converter (HEX, RGB, HSL)
- JWT Decoder (fully client-side)
- Sidebar-based navigation
- Copy-to-clipboard actions
- Error-first UX for invalid inputs
- localStorage persistence for active tool and tool inputs
- Responsive dashboard layout

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Lucide React

## Project Structure

- src/components/layout: Shell and sidebar navigation
- src/components/ui: Reusable UI primitives (cards, buttons, fields)
- src/features/tools: Feature slices for each utility
- src/hooks: Shared hooks (localStorage, clipboard)
- src/utils: Conversion and validation logic
- src/types: Shared domain types

## Setup

1. Install dependencies:
   npm install
2. Start development:
   npm run dev
3. Build production bundle:
   npm run build
4. Preview production output:
   npm run preview

## Notes

- No backend required.
- JWT decode is performed locally and does not verify signature authenticity.
