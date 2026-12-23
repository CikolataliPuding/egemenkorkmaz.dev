---
summary: A distributed system that scores attacks landing on honeypots and makes a tiered decision about each one.
role: Team lead and architect
team: 5 people
period: Since September 2026
status: In development
---

## The problem

A honeypot gets connections all day and most of them are noise. You can't block every one, and you can't have a person look at every one either. The real question is which to block automatically, which to bring to an analyst, and which to just watch.

## Approach

Sensors write events to a message queue. A central engine normalizes them, scores them and decides: block automatically, ask an analyst, monitor, or raise an alert.

- **Blocks expire:** Every block lifts itself. A wrong decision doesn't last forever.
- **The internal network has its own rule:** Anyone touching a honeypot inside the network is already inside. The scoring formula comes out low there, so the system would have stayed quiet exactly where it shouldn't. Inside, the decision follows the zone, not the score: always alert.
- **Decisions are written down:** Each architectural decision has its own document with the rejected options and the reasons.

## My part

I lead the team and own the architecture. I set up the technical specification, the division of work and CI. I wrote the core of the engine: normalization, weighted scoring, the decision policy, and the first end-to-end flow connecting them to the queue.

## Result

The first end-to-end flow works in a lab environment: attack simulation, sensor, queue, engine, decision.

## What's missing

- There is no analyst panel yet.
- External threat intelligence sources and real blocking at the gateway aren't finished.
- The scoring weights haven't been tuned on real traffic.
