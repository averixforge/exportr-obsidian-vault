# Code & Research MOC

## Coding & Architecture Notes

```dataview
TABLE platform AS "Platform", dateformat(date(exported_at), "yyyy-MM-dd") AS "Date"
FROM "AI-Chats" AND #coding
SORT exported_at DESC
```

## Math & ML Research Notes

```dataview
TABLE platform AS "Platform", dateformat(date(exported_at), "yyyy-MM-dd") AS "Date"
FROM "AI-Chats" AND (#math OR #research OR #ml)
SORT exported_at DESC
```