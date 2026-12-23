---
summary: A gateway that sends suspicious requests to an AI-generated fake server instead of blocking them.
role: Model training, decision engine and honeypot
team: Team project
period: April – May 2026
status: Prototype
---

## The problem

When you block attackers, they know they've been caught and try another way. Erlik is the ruler of the underworld in Turkic mythology, and that's where the idea comes from: instead of closing the door, let the attacker into a controlled, fake world.

To do that, you first have to understand the intent of every request without making the user wait. The limit I set was for the model to answer in under 10 milliseconds for 95% of requests.

## Approach

Instead of asking a large language model, I trained a small classifier. Requests fall into three classes: safe, off-task and threat. Next to the model, a rule engine has the final say on explicit attack phrases. A request marked as a threat goes to a fake Linux server played by a language model running locally. Personal data is masked too.

To choose the model, I tried training seven on the same data:

| Model | Accuracy | p95 latency when quantized |
|---|---|---|
| **MiniLM-L12** | **98.3%** | **7.2 ms** |
| mBERT | 97.0% | 16.6 ms |
| DeBERTa-v3-small | 96.0% | 19.4 ms |
| ModernBERT-base | 93.3% | 26.1 ms |
| XLM-R base | 89.2% | 23.5 ms |
| TinyBERT-4L | 88.6% | 2.1 ms |

Accuracy is on a 702-example test set; latency was measured on a laptop CPU (i5-12500H, 32 tokens). The seventh, T5-small, didn't fit the task and couldn't be trained.

## What I didn't expect

One of the smallest models beat all the others. DeBERTa started well at 96%, but when I quantized it to 8 bits for speed, it fell to 64–69% on the check examples. Had I looked only at the training result, I wouldn't have noticed until deployment.

## What's missing

- I checked the quantized models on only 45 examples. MiniLM made no mistakes there, but claiming "100%" from so few examples would be wrong.
- The 10 ms limit holds for the model itself. The total time including the web service is longer.
- I have no measurement showing that the fake server really keeps attackers busy for longer.
