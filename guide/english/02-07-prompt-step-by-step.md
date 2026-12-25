# Step-by-step thinking and "plan first"

*Prompt engineering · intermediate · 5 min · checked 2026-12*

**For hard tasks, ask the model to plan or reason before it gives the final answer.**

## Why it helps

Models write one piece at a time. If they jump straight to the final answer on a hard problem (maths, logic, planning, code), they can make mistakes. If they first write their steps, the result is usually better.

## Simple ways to ask

- "Think step by step."
- "First make a plan in 5 steps. Wait for my OK."
- "List the facts you will use. Then answer."
- "Check your answer once before you reply."

```
BEFORE:
A shop gives 15% off, then 10% off the new price on a Rs 2,000 item.
What is the final price?
(Quick guess: 1,500, which is wrong.)
```

```
AFTER:
A shop gives 15% off, then 10% off the new price on a Rs 2,000 item.
Work step by step, show each calculation, then give the final price
on its own line.
(1) 2,000 - 15% = 1,700  (2) 1,700 - 10% = 1,530  Final: Rs 1,530
```

## Plan first for big jobs

For long tasks, do not ask for everything at once.

```
I want to write a 10-page guide on starting a home bakery.
Do NOT write it yet. First give me:
1. A 6-section outline
2. 3 questions you need answered
Then wait.
```

## Newer "thinking" models

Many current apps have a **thinking** or **reasoning** mode that does this for you inside. It can be slower and use more limit. For easy tasks, keep it off; for hard ones, turn it on. A prompt like "think step by step" is often not needed in that mode, but "show the key steps" is still useful.

> **Tip:** Use step-by-step for maths, logic, plans and code. Skip it for simple rewriting.

> **Warning:** The shown reasoning can still contain mistakes. Check the final answer, especially numbers.

## Try it

```
I want to {{big goal}}. Do not do it yet. First give me: 1) a plan in 5 steps, 2) the 3 biggest risks, 3) 3 questions you need me to answer. Then wait for my reply.
```

## Quiz

1. When is step-by-step most useful?
   - **Maths, logic, plans and code** ✓
   - Saying hello
   - Hard multi-part problems gain from visible steps.
2. For a big writing job you should first ask for…
   - **An outline and questions** ✓
   - The full 10 pages at once
   - A plan lets you fix direction before spending time and tokens.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
