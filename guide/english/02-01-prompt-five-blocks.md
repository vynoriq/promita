# The 5 blocks of a good prompt

*Prompt engineering · beginner · 6 min · checked 2026-12*

**Role, task, context, examples and output format make almost any prompt clear.**

## The 5 blocks

1. **Role**: who the model should act as.
2. **Task**: what exactly to do.
3. **Context**: facts it needs (who it is for, why, limits).
4. **Examples**: a sample of what good looks like.
5. **Output format**: the shape of the answer.

You do not need all five every time. The task is a must; add the others when the answer is not good enough.

## Before and after

```
BEFORE:
Write a post about my shop.
```

```
AFTER:
Role: You are a friendly social media writer.
Task: Write one Facebook post to announce my shop's Eid sale.
Context: Shop sells men's kurtas in Lahore. Sale is 20% off from
         10 to 15 March. Customers are men aged 20 to 40.
Examples: Tone like this: "Fresh kurtas, fair prices. Come say salam!"
Format: 60 words, 2 emojis, end with a call to action.
```

The second prompt takes 30 seconds longer to write and saves many retries.

## How to remember

> **Tip:** Who are you? What to do? For whom and why? Like what? In what shape?

## Tips

- Put blocks on separate lines. Labels help you and the model.
- If the answer is wrong, find which block was missing and add it.
- Save a good prompt as a template and reuse it with new details.

```
Role: {{role}}
Task: {{task}}
Context: {{context}}
Examples: {{examples}}
Format: {{format}}
```

## Try it

```
Role: You are a friendly social media writer.
Task: Write one short post announcing {{event or offer}}.
Context: My business is {{business}} in {{city}}. My customers are {{customers}}.
Examples: Tone like this: "{{one sample line}}".
Format: {{number}} words, {{number}} emojis, end with a call to action.
```

## Quiz

1. Which block is a must?
   - **Task** ✓
   - Examples
   - Role
   - Without a task there is nothing to do; the others are optional helpers.
2. The answer is too long. Which block do you fix?
   - **Output format** ✓
   - Role
   - Length and shape belong to the format block.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
