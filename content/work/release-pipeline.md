## Problem and constraints

Releases happened weekly, needed two engineers to watch dashboards and were often postponed. The pipeline had to work with the existing cluster and audit requirements.

## System architecture

![Release workflow with canary and promotion steps](/images/terminal.jpg)

Each merge produces a signed artifact. A controller shifts 5 percent of traffic, compares error budget burn and latency with the stable version, then promotes or rolls back.

## Key technical trade-offs

- Automated judgement over manual approval: faster, but the service level objectives must be honest
- One pipeline template for all services: consistent, but unusual services need an escape hatch
- Forward-only database migrations: safe rollback of code, more discipline in schema design

## Measurable outcomes

- From one deploy per week to about 30 per day
- Median time to restore under 6 minutes

The figures on this page are sample data for the template.
