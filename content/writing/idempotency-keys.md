---
title: Idempotency keys that survive retries
date: "2024-09-21"
summary: Store the key and the effect in one transaction, or do not bother.
category: Data
tags: [postgresql, api design]
cover: https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=70&auto=format&fit=crop
---

Networks fail after the server has done the work. Clients retry. Without a key, you do the work twice.

## One transaction

```sql
begin;
insert into request_key (key) values ($1) on conflict do nothing;
commit;
```

If the insert affects no row, return the stored response instead of running the operation again.

## Expire deliberately

Keep keys for longer than the longest client retry window, then remove them in small batches.

> [!WARNING]
> Never derive the key from a timestamp. A retry must send exactly the same value.
