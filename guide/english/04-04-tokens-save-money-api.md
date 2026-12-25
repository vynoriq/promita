# Save money on the API, with a cost example

*Save tokens and money · intermediate · 7 min · checked 2026-12*

**Model choice, prompt caching, Batch, max_tokens and counting first.**

## Five ways to cut cost

1. **Pick the right model.** Haiku 5.5 costs $0.10 in / $0.50 out per million tokens; Sonnet 5.6 costs $2 / $10. That is 20 times cheaper for easy jobs.
2. **Prompt caching.** If many requests start with the same long text (rules, a document), cached reads cost far less: about 0.1x of input price, and about 0.05x on Opus and Sonnet 5.5 and newer. Writing to the cache costs a bit more the first time.
3. **Batch API.** For jobs that can wait, Batch is 50% off.
4. **Set max_tokens.** It caps the length of the answer, so a runaway reply cannot cost much.
5. **Count tokens first.** Use the token counting feature in the docs to check size before you send a big job.

## Worked example

Job: 1,000 requests. Each has 10,000 input tokens and 1,000 output tokens.

**Sonnet 5.6** ($2 in / $10 out):
- Input per request: 10,000 / 1,000,000 x $2 = $0.02
- Output per request: 1,000 / 1,000,000 x $10 = $0.01
- Per request $0.03, so 1,000 requests = **$30**.

**Same job in Batch (50% off):** **$15**.

**Same job on Haiku 5.5** ($0.10 / $0.50): $0.001 + $0.0005 = $0.0015, so 1,000 requests = **$1.50**.

**Sonnet with caching:** if 8,000 of the 10,000 input tokens are the same each time and read from cache at 0.05x: cached part = 8,000 / 1,000,000 x $2 x 0.05 = $0.0008; fresh input 2,000 tokens = $0.004; output $0.01. About $0.0148 per request, so about **$14.80** (plus a small first-time cache write cost).

> **Tip:** Always test quality on 10 examples before moving a whole job to a cheaper model.

> **Warning:** The newer Claude tokenizer can make about 30% more tokens for the same text. Count with the model you will really use.

## Try it

```
My job: {{describe job}}, about {{number}} requests a day, each with about {{input tokens}} input tokens and {{output tokens}} output tokens. Calculate the cost on Haiku ($0.10/$0.50 per MTok) and Sonnet ($2/$10 per MTok), per day and per month. Show the math.
```

## Quiz

1. Batch API gives how much off?
   - 10%
   - **50%** ✓
   - 90%
   - Batch is 50% off for jobs that can wait.
2. In the example, Sonnet costs how much per request (no caching)?
   - **$0.03** ✓
   - $3
   - $0.0015
   - $0.02 input plus $0.01 output.
3. What does max_tokens help with?
   - **Caps answer length and cost** ✓
   - Makes the model smarter
   - Hides the key
   - It stops runaway output.

## Sources

- https://platform.claude.com/docs/en/about-claude/pricing
- https://platform.claude.com/docs/en/models/overview
