---
title: Reading a flame graph without guessing
date: "2025-02-03"
summary: Width is cost, height is only depth. Start from the widest plateau.
category: Performance
tags: [profiling, performance]
cover: https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=70&auto=format&fit=crop
featured: true
---

Flame graphs look busy, but they answer one question: where did the time go?

## Width, not height

A tall stack is deep recursion or layering. A **wide** frame is where the samples landed.

## Look for plateaus

A wide frame with nothing above it is doing the work itself. That is your first candidate.

| Shape | Usual meaning |
| --- | --- |
| Wide plateau | Hot loop or blocking call |
| Many thin towers | Per item overhead |
| Wide allocator frames | Memory churn |

## Verify with a benchmark

![Latency by release, sample data](/images/latency.jpg)

Change one thing, measure again, keep the result.
