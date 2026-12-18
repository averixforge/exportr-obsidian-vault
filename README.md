# Exportr Obsidian Vault (MIT Starter Kit)

A clean, ready-to-open **Obsidian starter vault** for organizing exported **ChatGPT**, **Claude**, and **Gemini** conversations — with YAML properties, Dataview dashboards, a crisp callout CSS snippet, and sample AI research notes.

Works with **any** Markdown AI chat notes (including files exported locally by [Exportr](https://exportr.averixforge.com)).

## What's Inside

```
vault/
├── AI-Chats/
│   ├── 2026-12-18_chatgpt_Fourier_series_intuition.md
│   ├── 2026-12-18_claude_Postgres_indexing_review.md
│   └── 2026-12-18_gemini_Transformer_attention_math.md
├── Dashboards/
│   ├── AI-Chat-Index.md          # Dataview overview by platform & date
│   └── Code-And-Research-MOC.md  # Filtered MOC by tag
├── Templates/
│   └── AI-Chat-Note-Template.md  # Reusable YAML frontmatter + callout template
└── .obsidian/snippets/
    └── exportr-callouts.css      # Clean styling for [!question], [!abstract], [!note]-
```

## Quick Start (60 Seconds)

1. Download or clone this repository.
2. In Obsidian, choose **Open folder as vault** → select the `vault/` folder (or copy `Dashboards/`, `Templates/`, and `.obsidian/snippets/exportr-callouts.css` into your existing vault).
3. Enable **Settings → Appearance → CSS snippets → `exportr-callouts`**.
4. *(Optional)* Install the community **Dataview** plugin to power the live tables inside `Dashboards/`.
5. Drop your exported ChatGPT, Claude, or Gemini `.md` files into `AI-Chats/`.

## Recommended Exportr Settings for This Vault

If you use [Exportr](https://exportr.averixforge.com/export-ai-chat-to-obsidian):
- **Format:** Obsidian MD (`.md`)
- **Filename template:** `{date}_{platform}_{title}`
- **Obsidian tags:** `ai-chat, research` (or topic tags like `ai-chat, math`, `ai-chat, coding`)

## Validate Structure

```bash
node validate.mjs
```

---

*MIT licensed by [AverixForge](https://averixforge.com). Exportr docs & issue tracker: [averixforge/exportr](https://github.com/averixforge/exportr).*