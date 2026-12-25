# Be specific: vague vs clear

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Say exactly what you want, for whom, and how much; guessing is where bad answers come from.**

## Why vague prompts fail

If you say "help me with my CV", the model must guess your job, country, length and style. It will guess the average, and the average is boring.

Think of a new colleague who knows nothing about your work. What would they need to hear to do it right?

## Before and after

```
VAGUE:
Give me a diet plan.
```

```
CLEAR:
Make a 7-day vegetarian diet plan for a 30-year-old man in Karachi,
70 kg, who wants to lose 3 kg in 2 months. Budget: under Rs 600 a day.
Use foods from local shops. Give breakfast, lunch, dinner and one snack.
Show the plan as a table. Add a note that I should ask a doctor first.
```

```
VAGUE:
Explain machine learning.
```

```
CLEAR:
Explain machine learning to a 15-year-old in 120 words.
Use one example from daily life (like YouTube suggestions).
No maths, no jargon.
```

## Ways to be specific

- **Audience**: for a child, a boss, a customer.
- **Size**: 100 words, 5 bullets, 3 options.
- **Style**: formal, friendly, funny, simple.
- **Limits**: budget, time, tools you have.
- **Do / don't**: "Do not use the word 'revolutionary'."

> **Tip:** Say what to do, not only what to avoid. "Write in short plain sentences" works better than "don't be complicated".

> **Warning:** More words is not always better. Add words that remove guessing, not filler.

## Try it

```
Help me with {{topic}}. Before you answer, ask me up to 5 questions about my audience, goal, length and style, so you do not have to guess. Then wait for my reply.
```

## Quiz

1. Which prompt is more specific?
   - Write something about tea.
   - **Write 80 words for tea-shop customers about our new cardamom chai, friendly tone.** ✓
   - It names audience, size, topic and tone.
2. What should extra words in a prompt do?
   - **Remove guessing** ✓
   - Just fill space
   - Useful detail helps; filler does not.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
