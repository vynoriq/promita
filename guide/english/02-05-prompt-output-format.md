# Output format: lists, tables, JSON, length

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Tell the model the exact shape and size of the answer so you can use it right away.**

## Why format matters

A good answer in the wrong shape still costs you time to fix. Decide how you will use the answer, then ask for that shape.

## Common formats

- **Bullet list**: quick ideas. "Give 7 bullets, max 10 words each."
- **Numbered steps**: how-to guides.
- **Table**: comparisons. "Make a table with columns: Name, Price, Pros, Cons."
- **JSON**: for apps and code. "Return only valid JSON."
- **Length limit**: "Max 100 words", "3 sentences", "under 280 characters".
- **Plain text**: "No markdown, no emojis" (good for pasting into SMS).

## Before and after

```
BEFORE:
Compare Notion and Obsidian.
(You get 600 words of text.)
```

```
AFTER:
Compare Notion and Obsidian for a student.
Format: a table with columns Feature, Notion, Obsidian (6 rows).
Then one line: "Pick X if ... Pick Y if ...".
Total under 150 words.
```

## JSON example

```
Extract the data from this text and return ONLY valid JSON, no
explanation, using this shape:
{"name": "", "phone": "", "city": "", "order": []}

Text: "Hi, Sana here from Multan, 0300-0000000, I need 2 kg dates
and 1 kg almonds."
```

> **Tip:** Show the shape you want with an example. Models follow shapes very well.

## Tips

- Say what to do with missing data: "Use null if unknown."
- Ask for "the answer first, then a short reason" if you are in a hurry.
- If you will paste into an app, ask for plain text without extra chat like "Sure! Here is...".

## Try it

```
Compare {{option A}} and {{option B}} for {{who you are}}. Format: a table with columns Feature, {{option A}}, {{option B}} (6 rows). Then one line: "Pick A if ... Pick B if ...". Total under 150 words.
```

## Quiz

1. You want to paste the answer into an app. What do you ask for?
   - **Only valid JSON, no extra talk** ✓
   - A long essay
   - Apps need a clean, predictable shape.
2. Best way to show a format?
   - **Give a small example of the shape** ✓
   - Hope the model guesses
   - Models copy shapes very well.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
