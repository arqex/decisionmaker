# Decision Maker

A React application that helps users make informed decisions by scoring choices against weighted criteria using a decision matrix approach.

## Overview

Decision Maker allows you to:
- Define multiple choices to compare (e.g., job offers, products, locations)
- Set criteria that matter to you (e.g., salary, work-life balance, growth potential)
- Score each choice against each criterion on a 1-5 scale
- View calculated results showing the best option based on your scores

## Tech Stack

- **React 19** with TypeScript
- **Vite** for development and building
- **Tailwind CSS v4** for styling
- **shadcn/ui** components (Radix primitives)
- **Bun** as the package manager

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your system

### Installation

```bash
bun install
```

### Development

```bash
bun run dev
```

### Build

```bash
bun run build
```

### Preview Production Build

```bash
bun run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/          # shadcn/ui components
│   ├── ScoreMatrix  # Desktop table view
│   └── ScoreCards   # Mobile card view
├── context/
│   └── DecisionContext.tsx  # Global state management
├── types/
│   └── index.ts     # TypeScript type definitions
└── App.tsx
```

## How It Works

1. **Add Choices**: Enter the options you're deciding between
2. **Define Criteria**: Add the factors that influence your decision
3. **Score**: Rate each choice against each criterion (1-5)
4. **Calculate**: View results sorted by total score to identify the best option

The app uses a responsive design with a table-based matrix view on desktop and a card-based layout on mobile devices.
