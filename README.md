# Markdown Reader

A minimal, distraction-free markdown editor that runs locally in your browser. Built with Bun, React 19, TipTap, and Tailwind CSS 4.

## Features

- WYSIWYG markdown editing with auto-save
- File tree sidebar with folder support
- Table editing support
- Configurable content directory — your notes stay on your machine

## Setup

**Prerequisites:** [Bun](https://bun.sh) installed.

```bash
git clone <repo-url>
cd markdown-reader
bun install
```

## Add your markdown files

Put your `.md` files in the `pages/` directory:

```
pages/
├── my-notes.md
├── projects/
│   └── overview.md
└── journal/
    └── 2026-03.md
```

The sidebar is built automatically from whatever files are there. Subdirectories become sections.

## Run

```bash
# Development (with hot reload)
bun dev

# Production
bun start
```

Open [http://localhost:3000](http://localhost:3000).

## Custom content directory

If you want to keep your notes somewhere else (e.g. a synced folder), set the `PAGES_DIR` environment variable:

```bash
PAGES_DIR=~/Documents/notes bun dev
```

Or put it in a `.env` file (not committed):

```env
PAGES_DIR=/Users/you/Documents/notes
```

## Build

```bash
bun run build
```

Output goes to `dist/`.

## Stack

- [Bun](https://bun.sh) — runtime + server
- [React 19](https://react.dev)
- [TipTap](https://tiptap.dev) — WYSIWYG editor
- [Tailwind CSS 4](https://tailwindcss.com)
