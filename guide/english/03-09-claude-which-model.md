# Which Claude model should you choose?

*Claude: set up and use · beginner · 5 min · checked 2026-12*

**Fable, Opus, Sonnet and Haiku: strength, price and when to use each.**

## The idea

A bigger model is smarter but costs more and uses your limit faster. A smaller model is faster and cheaper. Use the smallest one that does the job well.

## Models and API prices (Dec 2026, per million tokens)

- **Claude Fable 5.2** (`claude-fable-5-2`): $8 input, $40 output.
- **Claude Opus 5.6** (`claude-opus-5-6`): $4 input, $20 output.
- **Claude Sonnet 5.6** (`claude-sonnet-5-6`): $2 input, $10 output.
- **Claude Haiku 5.5** (`claude-haiku-5-5`): $0.10 input, $0.50 output (for prompts up to 100K tokens).

## Simple guide

- **Haiku:** quick simple jobs: sorting, short replies, labels, translations of small text.
- **Sonnet:** your daily choice for writing, coding and analysis.
- **Opus:** harder problems that need more careful thinking.
- **Fable:** the most demanding work. Try it only when a cheaper model fails.

## How to choose

1. Start with Sonnet.
2. If answers are too weak, go up one step.
3. If answers are already good and the job is easy, try Haiku.

> **Tip:** Prices change. Check the official models page before you plan a budget.

> **Tip:** In claude.ai you pick the model in the chat box. Which models you can use depends on your plan.

> **Warning:** A new tokenizer can make the same text about 30% more tokens than older models. Test your own text.

## Try it

```
I have these jobs: {{list 4 jobs}}. For each one, tell me whether a small, medium or large AI model is enough, and why. Keep each answer to one line.
```

## Quiz

1. Which model is cheapest?
   - Fable 5.2
   - Sonnet 5.6
   - **Haiku 5.5** ✓
   - Haiku is $0.10 input / $0.50 output per million tokens.
2. Which model do you try first for daily work?
   - Always the biggest
   - **Sonnet, then move up or down** ✓
   - Random
   - Start in the middle and adjust.

## Sources

- https://platform.claude.com/docs/en/models/overview
- https://platform.claude.com/docs/en/about-claude/pricing
