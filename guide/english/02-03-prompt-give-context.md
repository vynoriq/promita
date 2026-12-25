# Give context: the model knows only what you tell it

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Tell the model who the answer is for, why you need it, and what is already decided.**

## The model starts from zero

At the start of a chat the model knows nothing about you, your business, your boss or your goal. If you skip context, you get a general answer that fits everyone and helps no one.

## What good context contains

- **Who**: you, your reader, your customer.
- **Why**: the goal behind the task.
- **What exists**: past work, rules, numbers, deadlines.
- **What is decided**: choices that must not change.
- **What went wrong before**: so it avoids the same mistake.

## Before and after

```
BEFORE:
Write a reply to this customer.
```

```
AFTER:
I run a small online shoe shop in Rawalpindi. A customer got the wrong
size and is angry. Our rule: we replace once for free within 7 days,
the customer pays return shipping only if the size was their mistake.
This time it was OUR mistake. Write a short, polite reply in simple
English that says sorry, offers a free exchange with free pickup,
and asks for a photo of the box.

Customer message: "{{paste message}}"
```

Now the answer fits your real shop, your rule and your tone.

## A quick trick

Ask the model what it needs:

```
Before you answer, list the 5 most important things you still need to
know from me. Wait for my answers.
```

> **Tip:** Explain the **why**. "Keep it short because people read this on phones" lets the model make better choices than a bare "keep it short".

> **Warning:** Do not paste secrets as context. Use placeholders (see the safety lesson).

## Try it

```
I need help with {{task}}. Before you answer, ask me the 5 most important questions about my situation, my reader and my goal. Wait for my answers, then write the final version.
```

## Quiz

1. What does the model know at the start of a new chat?
   - Everything about me
   - **Only what I write in the chat** ✓
   - Unless memory or a project is set, it starts from zero.
2. Why add the reason ("why") to an instruction?
   - **It helps the model make better choices** ✓
   - It makes the answer longer
   - A reason lets the model apply the idea to new cases.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
