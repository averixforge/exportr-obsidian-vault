# AI Chat Index

Requires the community **Dataview** plugin (or browse `AI-Chats/` directly).

## All Exported AI Conversations

```dataview
TABLE
  platform AS "Platform",
  dateformat(date(exported_at), "yyyy-MM-dd") AS "Exported",
  join(filter(tags, (t) => t != "ai-chat"), ", ") AS "Topics"
FROM "AI-Chats"
SORT exported_at DESC
```

## By Platform

### ChatGPT
```dataview
LIST FROM "AI-Chats" WHERE platform = "chatgpt" SORT exported_at DESC
```

### Claude
```dataview
LIST FROM "AI-Chats" WHERE platform = "claude" SORT exported_at DESC
```

### Gemini
```dataview
LIST FROM "AI-Chats" WHERE platform = "gemini" SORT exported_at DESC
```