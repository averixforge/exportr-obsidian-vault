---
title: "Postgres indexing review"
platform: claude
url: "https://claude.ai/chat/example-postgres-indexing"
exported_at: "2026-12-18T09:15:00Z"
tags:
  - ai-chat
  - coding
  - postgres
---

# Postgres indexing review

> [!question] You
> When should I pick a composite B-tree index versus a partial index on an orders table?

> [!note]- Thinking
> Compare selectivity of status filtering vs range scans on created_at; cover write amplification.

> [!abstract] Claude
> Use a **partial index** when queries consistently filter on a small subset of rows (for example `status = 'pending'`).
>
> | Index Type | Best For | Write Overhead |
> | --- | --- | --- |
> | Composite `(tenant_id, created_at DESC)` | Multi-tenant pagination | Medium |
> | Partial `WHERE status = 'pending'` | Hot job queues | Low |
>
> ```sql
> CREATE INDEX CONCURRENTLY idx_orders_pending
>   ON orders (created_at DESC)
>   WHERE status = 'pending';
> ```