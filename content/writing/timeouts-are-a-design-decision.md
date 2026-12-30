---
title: Timeouts are a design decision
date: "2025-05-14"
summary: Default timeouts hide failure. Budget them from the user inwards.
category: Reliability
tags: [distributed systems, resilience]
cover: https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=70&auto=format&fit=crop
featured: true
---

A request has one deadline: the moment the person waiting gives up. Every hop underneath has to fit inside it.

## Budget from the outside in

Start with what the user tolerates, then divide it. If the page can wait 800 ms, a downstream call cannot be allowed 30 seconds.

![Edge request path](/images/architecture.jpg)

## Propagate the deadline

```ts
export async function call(url: string, deadline: number) {
  const remaining = deadline - Date.now();
  if (remaining <= 0) throw new Error("deadline exceeded");
  return fetch(url, { signal: AbortSignal.timeout(remaining) });
}
```

> [!TIP]
> Log the remaining budget at each hop. Slow dependencies become obvious within a day.

## Retries spend the same budget

A retry is not free time. Cap attempts, add jitter and only retry operations that are idempotent.
