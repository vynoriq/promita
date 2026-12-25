# Short prompts that work

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Short prompts save tokens and time when the task is simple; use a tiny formula to keep them clear.**

## When short is better

Long prompts cost more tokens and are slower to write. For simple, common tasks (translate, fix grammar, summarise, rename), a short prompt is enough and often gives a cleaner answer.

Use a longer prompt when the task is new, risky, creative in a special style, or must follow strict rules.

## The short-prompt formula

```
VERB + WHAT + FOR WHOM + SIZE/FORMAT
```

```
Summarise this email for my boss in 3 bullets.
Translate to simple English, keep names unchanged.
Fix grammar only. Do not change the meaning.
Rewrite for WhatsApp: friendly, under 40 words.
```

## Before and after

```
TOO LONG:
Hello! I hope you are doing well. I would be very grateful if you
could kindly help me by looking at the following paragraph and, if
possible, improving the grammar a little bit, thank you so much...
```

```
SHORT:
Fix grammar only, keep my words:
{{text}}
```

## Ready short prompts

- "Explain {{topic}} like I am 12, in 5 lines."
- "Give 10 title ideas for {{topic}}, max 8 words each."
- "Make this shorter by half, keep the key facts: {{text}}"
- "Turn these notes into a to-do list with priorities: {{notes}}"
- "What are 3 mistakes beginners make in {{topic}}?"
- "Reply to this message politely, in 2 sentences: {{message}}"
- "Pros and cons of {{option}} in a 2-column table."

> **Tip:** Skip greetings and "please kindly" chains. Polite is fine, but every extra word is a token.

> **Warning:** If a short prompt gives a poor answer, do not just repeat it. Add the missing block: context, example or format.

## Try it

```
Make this shorter by half, keep the key facts, and keep my tone: {{text}}
```

## Quiz

1. When is a short prompt a good choice?
   - **For simple, common tasks** ✓
   - For every task, always
   - Complex or risky tasks need more detail.
2. A short prompt gave a poor answer. What now?
   - **Add context, an example, or a format** ✓
   - Send the same prompt 10 times
   - Find the missing block.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
