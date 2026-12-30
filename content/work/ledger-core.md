## Problem and constraints

Marketplace settlement relied on a ledger that could double-post when clients retried. Month end traffic was ten times the daily average, and every entry had to be auditable.

## System architecture

Posting requests carry an idempotency key. A single PostgreSQL transaction writes the balanced entries, the key and an outbox row. Consumers read the outbox through Kafka.

```sql
create table entry (
  id bigint generated always as identity primary key,
  account_id bigint not null,
  amount_minor bigint not null,
  idempotency_key text not null,
  unique (idempotency_key, account_id)
);
```

## Key technical trade-offs

Serializable isolation on the posting path costs occasional retries, but removes a whole class of balance bugs. Balances are derived and cached, never edited in place.

## Measurable outcomes

- Zero reconciliation incidents after cutover
- Month end settlement finished in 40 minutes instead of 5 hours

The figures on this page are sample data for the template.
