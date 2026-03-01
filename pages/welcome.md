# Welcome to Markdown Reader

This is your personal markdown workspace.

## Getting started

Add your `.md` files to the `pages/` directory (or any subdirectory) and they will appear in the sidebar automatically.

```
pages/
├── my-notes.md
├── projects/
│   ├── project-a.md
│   └── project-b.md
└── journal/
    └── 2026-03.md
```

## Tips

- Files are organized by folder in the sidebar
- Changes are auto-saved as you type
- Use a custom directory by setting the `PAGES_DIR` environment variable

```bash
PAGES_DIR=/path/to/my/notes bun dev
```
