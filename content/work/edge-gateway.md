## Problem and constraints

Every request travelled to a single origin region to be authenticated, even when the response was cacheable. Carriers in distant regions saw p99 latency above 200 ms.

- No change to public API contracts
- Token revocation must apply within 30 seconds
- Migration route by route, with instant rollback

## System architecture

![Edge request path: client, edge worker, gateway, cache and core service](/images/architecture.jpg)

A thin edge worker verifies tokens against cached public keys, serves cacheable reads from a key-value store and forwards everything else over mTLS.

## Key technical trade-offs

| Decision | Gained | Accepted |
| --- | --- | --- |
| Short lived signed tokens | No origin lookup | Revocation list to replicate |
| Stale-while-revalidate reads | Predictable latency | Up to 5 s of staleness |
| Writes stay in one region | Simple consistency | Write latency unchanged |

> [!IMPORTANT]
> The edge holds no business rules. Anything that needs a transaction goes to the core service.

## Measurable outcomes

- p99 latency fell from 212 ms to 71 ms
- Origin traffic dropped by 63 percent
- Two incidents were absorbed by cache with no customer impact

The figures on this page are sample data for the template.
