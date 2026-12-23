---
summary: A platform for training AI assistants on your own computer, for places where data can't leave the building.
role: Sole developer
team: Solo
period: '2026'
status: In development
---

## The problem

An assistant that knows a factory's maintenance records or a security team's notes would be very useful. But that data often can't leave the organization. Training a model on your own hardware is possible, yet the tools are scattered: training in one place, evaluation in another, and the reason a version was chosen nowhere at all.

## Approach

Tunehive brings the whole loop together: data, training, evaluation, versioning and export.

- **Estimate first:** Before training starts, it predicts whether your GPU memory will be enough.
- **Question by question evaluation:** The old and new models answer the same questions side by side. The report shows exactly what improved and what broke.
- **A trail of every step:** Each step is logged. The logs hold metadata only, never data rows, questions or answers.

There is a desktop app, a command line and a small team server.

## What I didn't expect

I trained two versions on a 4 GB laptop GPU with 120 synthetic maintenance conversations. The second, trained for longer, was better on average text similarity. But on questions with a definite right answer it fell from the first version's 50% to 25%, back to the level of the untrained model. While learning the domain, it had forgotten some of its instruction following.

Looking at a single average, I would have picked the second version. That's why the question by question report exists.

## What's missing

- This trial used 8 evaluation questions, so it is a warning more than a measurement.
- The memory estimate was calibrated on one model and one GPU.
- Training can't be paused, only cancelled.
