---
summary: A decision support system that estimates how many people may be inside a collapsed building, without inventing an exact number.
role: Integration and shared infrastructure
team: 4 people
period: December 2026, 12-hour hackathon
status: Prototype running on simulated data
---

## The problem

An earthquake hits on a winter night and a search team arrives at a collapsed apartment block. Their first question: how many people could be inside? The population register doesn't say who was home that night. Electricity use at that moment doesn't help either, because at 3 a.m. a full, sleeping home looks the same as an empty one.

Smart meters and entrance cameras already hold this information indirectly. But revealing "this building is empty right now" on an ordinary day is a security problem of its own.

## Approach

- **Two sources:** The meter model looks at the evening pattern, not the night reading. The camera blurs faces on the device and sends only entry and exit counts.
- **No exact number:** The system gives an 80% interval. When the two sources disagree, it says so instead of hiding it.
- **A lock:** Estimates stay closed on normal days. Only an earthquake reported by the Kandilli Observatory opens the lock, and it closes by itself after two hours. Every read goes into a hash-chained audit log.
- **Buildings without data are grey:** "No data" is not the same as "nobody inside".

## My part

I set up the repository skeleton, the data contracts between modules, the tests and CI. So that four people could work at once, modules never call each other; they only exchange JSON files with fixed schemas. If one module crashes, the demo still opens. I also wrote the probabilistic fusion of meter and camera data and the earthquake simulation flow.

## Result

The full flow runs on a single laptop. We also tested the occupancy model on real household data (the ECO dataset from ETH Zurich): AUC 0.89. That is only 5 households and 149 winter nights, so it is encouraging, not proof.

## What's missing

- Meter and entrance camera data are simulated. There is no link to any institution.
- The model gets noticeably worse in homes with little evening activity.
- Camera accuracy at a real building entrance hasn't been measured yet.

We came last in the competition. That is a story of its own: [Sonuncu olduk](/blog/sonuncu-olduk-bir-hackathon-degerlendirmesinin-anatomisi/) (in Turkish).
